import type { Dayjs } from "@calcom/dayjs";
import dayjs from "@calcom/dayjs";
import type { BookingRepository } from "@calcom/features/bookings/repositories/BookingRepository";
import {
  getBusyTimesFromLimits,
} from "@calcom/features/busyTimes/lib/getBusyTimesFromLimits";
import { getBusyTimesService } from "@calcom/features/di/containers/BusyTimes";
import type { EventTypeRepository } from "@calcom/features/eventtypes/repositories/eventTypeRepository";
import type { PrismaHolidayRepository } from "@calcom/features/holidays/repositories/PrismaHolidayRepository";
import type { PrismaOOORepository } from "@calcom/features/ooo/repositories/PrismaOOORepository";
import type { IRedisService } from "@calcom/features/redis/IRedisService";
import type { DateOverride, WorkingHours } from "@calcom/features/schedules/lib/date-ranges";
import { buildDateRanges, subtract } from "@calcom/features/schedules/lib/date-ranges";
import { getWorkingHours } from "@calcom/lib/availability";
import { ErrorCode } from "@calcom/lib/errorCodes";
import { getHolidayService } from "@calcom/lib/holidays";
import { getHolidayEmoji } from "@calcom/lib/holidays/getHolidayEmoji";
import { HttpError } from "@calcom/lib/http-error";
import { parseBookingLimit } from "@calcom/lib/intervalLimits/isBookingLimits";
import { parseDurationLimit } from "@calcom/lib/intervalLimits/isDurationLimits";
import { getPeriodStartDatesBetween as getPeriodStartDatesBetweenUtil } from "@calcom/lib/intervalLimits/utils/getPeriodStartDatesBetween";
import logger from "@calcom/lib/logger";
import { safeStringify } from "@calcom/lib/safeStringify";
import { withReporting } from "@calcom/lib/sentryWrapper";
import { UserWithSelectedCalendars } from "@calcom/lib/server/withSelectedCalendars";
import type {
  OutOfOfficeEntry,
  OutOfOfficeReason,
  User,
} from "@calcom/prisma/client";
import { EventTypeMetaDataSchema } from "@calcom/prisma/zod-utils";
import type { CalendarFetchMode, EventBusyDetails, IntervalLimitUnit } from "@calcom/types/Calendar";
import type { TimeRange, WorkingHours as WorkingHoursWithUserId } from "@calcom/types/schedule";
import type { Optional } from "@calcom/types/utils";
import { UserForAvailabilityCheck } from "~/availability/lib/findUsersForAvailabilityCheck";

const log = logger.getSubLogger({ prefix: ["getUserAvailability"] });

export type EventType = Awaited<ReturnType<(typeof EventTypeRepository)["prototype"]["findForSlots"]>>;

type GetUserAvailabilityParams = {
  withSource?: boolean;
  dateFrom: Dayjs;
  dateTo: Dayjs;
  afterEventBuffer?: number;
  beforeEventBuffer?: number;
  duration?: number;
  bypassBusyCalendarTimes?: boolean;
  silentlyHandleCalendarFailures?: boolean;
  mode?: CalendarFetchMode;
};

interface GetUserAvailabilityParamsDTO {
  availability: (DateOverride | WorkingHours)[];
}

type UserAvailabilityBusyDetails = Optional<EventBusyDetails, "source">;

export type GetUserAvailabilityResult = {
  busy: UserAvailabilityBusyDetails[];
  timeZone: string;
  dateRanges: {
    start: dayjs.Dayjs;
    end: dayjs.Dayjs;
  }[];
  oooExcludedDateRanges: {
    start: dayjs.Dayjs;
    end: dayjs.Dayjs;
  }[];
  workingHours: WorkingHoursWithUserId[];
  datesOutOfOffice?: IOutOfOfficeData;
};

export interface IFromUser {
  id: number;
  displayName: string | null;
}

export interface IToUser {
  id: number;
  username: string | null;
  displayName: string | null;
}

export interface IOutOfOfficeData {
  [key: string]: {
    fromUser: IFromUser | null;
    toUser?: IToUser | null;
    reason?: string | null;
    emoji?: string | null;
    notes?: string | null;
    showNotePublicly?: boolean;
  };
}

export interface IUserAvailabilityService {
  eventTypeRepo: EventTypeRepository;
  oooRepo: PrismaOOORepository;
  bookingRepo: BookingRepository;
  redisClient: IRedisService;
  holidayRepo: PrismaHolidayRepository;
}

export class UserAvailabilityService {
  constructor(public readonly dependencies: IUserAvailabilityService) {}

  async _getEventType(id: number) {
    const eventType = await this.dependencies.eventTypeRepo.findByIdForUserAvailability({ id });
    if (!eventType) {
      return eventType;
    }
    return {
      ...eventType,
      metadata: EventTypeMetaDataSchema.parse(eventType.metadata),
    };
  }

  getEventType = withReporting(this._getEventType.bind(this), "getEventType");

  private async parseLimits(eventType: { durationLimits?: unknown; bookingLimits?: unknown } | null) {
    const bookingLimits =
      eventType?.bookingLimits &&
      typeof eventType.bookingLimits === "object" &&
      Object.keys(eventType.bookingLimits).length > 0
        ? parseBookingLimit(eventType.bookingLimits)
        : null;
    const durationLimits =
      eventType?.durationLimits &&
      typeof eventType.durationLimits === "object" &&
      Object.keys(eventType.durationLimits).length > 0
        ? parseDurationLimit(eventType.durationLimits)
        : null;
    return { bookingLimits, durationLimits };
  }

  /** This should be called getUsersWorkingHoursAndBusySlots (...and remaining seats, and final timezone) */
  async _getUserAvailabilityFromEventType(
    params: GetUserAvailabilityParams & {eventType: NonNullable<EventType>;},
  ): Promise<GetUserAvailabilityResult> {
    const {
      dateFrom,
      dateTo,
      eventType,
      afterEventBuffer,
      beforeEventBuffer,
      duration,
      bypassBusyCalendarTimes = false,
      silentlyHandleCalendarFailures = false,
      mode = "none",
      withSource = false,
    } = params;

    const availability = eventType.owner.availability;
    if (!availability) {
      throw new HttpError({ statusCode: 400, message: ErrorCode.AvailabilityNotFoundInSchedule });
    }

    let finalTimezone: string = eventType.owner.timeZone;

    const workingHours = getWorkingHours({ timeZone: finalTimezone }, availability);

    const outOfOfficeDays =
      (await this.dependencies.oooRepo.findUserOOODays({
        userId: eventType.owner.id,
        dateFrom: dateFrom.toISOString(),
        dateTo: dateTo.toISOString(),
      }));

    const datesOutOfOffice: IOutOfOfficeData = this.calculateOutOfOfficeRanges(outOfOfficeDays, availability);

    const holidayBlockedDates = await this.calculateHolidayBlockedDates(
      eventType.owner.id,
      dateFrom.toDate(),
      dateTo.toDate(),
      availability
    );

    for (const [date, holidayData] of Object.entries(holidayBlockedDates)) {
      if (!datesOutOfOffice[date]) {
        datesOutOfOffice[date] = holidayData;
      }
    }

    const travelSchedules: {
      startDate: Dayjs;
      endDate?: Dayjs;
      timeZone: string;
    }[] = eventType.owner.travelSchedules.map((schedule) => {
          let endDate: Dayjs | undefined;
          if (schedule.endDate) {
            endDate = dayjs(schedule.endDate);
          }
          return {
            startDate: dayjs(schedule.startDate),
            endDate,
            timeZone: schedule.timeZone,
          };
        });

    const { dateRanges, oooExcludedDateRanges } = buildDateRanges({
      dateFrom,
      dateTo,
      availability,
      timeZone: finalTimezone,
      travelSchedules,
      outOfOffice: datesOutOfOffice,
    });

    if (dateRanges.length === 0)
      return {
        busy: [],
        timeZone: finalTimezone,
        dateRanges: [],
        oooExcludedDateRanges: [],
        workingHours: [],
        datesOutOfOffice: undefined,
      };

    const { bookingLimits, durationLimits } = await this.parseLimits(eventType);

    // TODO: only query what we need after applying limits (shrink date range)
    const getBusyTimesStart = dateFrom.toISOString();
    const getBusyTimesEnd = dateTo.toISOString();

    const selectedCalendars = eventType?.useEventLevelSelectedCalendars
      ? eventType.owner.allSelectedCalendars.filter((calendar) => calendar.eventTypeId === eventType.id)
      : eventType.owner.userLevelSelectedCalendars;

    let busyTimesFromLimits = await getBusyTimesFromLimits(
        bookingLimits,
        durationLimits,
        dateFrom.tz(finalTimezone),
        dateTo.tz(finalTimezone),
        duration,
        eventType,
        [],
        finalTimezone,
        undefined
      );

    let busyTimes = [];
    try {
      const busyTimesService = getBusyTimesService();
      busyTimes = await busyTimesService.getBusyTimes({
        credentials: eventType.owner.credentials,
        startTime: getBusyTimesStart,
        endTime: getBusyTimesEnd,
        eventTypeId: eventType.id,
        userId: eventType.owner.id,
        userEmail: eventType.owner.email,
        username: `${eventType.owner.username}`,
        beforeEventBuffer,
        afterEventBuffer,
        selectedCalendars,
        rescheduleUid: null,
        duration,
        currentBookings: null,
        bypassBusyCalendarTimes,
        silentlyHandleCalendarFailures,
        mode,
      });
    } catch (error) {
      log.error(`Error fetching busy times for user ${eventType.owner.username}:`, error);
      return {
        busy: [],
        timeZone: finalTimezone,
        dateRanges: [],
        oooExcludedDateRanges: [],
        workingHours: [],
        datesOutOfOffice: undefined,
      };
    }

    const detailedBusyTimesWithSource: EventBusyDetails[] = [
      ...busyTimes.map((a) => ({
        ...a,
        start: dayjs(a.start).toISOString(),
        end: dayjs(a.end).toISOString(),
        title: a.title,
        source: a.source,
      })),
      ...busyTimesFromLimits,
    ];

    const detailedBusyTimes: UserAvailabilityBusyDetails[] = withSource
      ? detailedBusyTimesWithSource
      : detailedBusyTimesWithSource.map(({ source, ...rest }) => rest);

    log.debug(
      `EventType: ${eventType.id} | User: ${eventType.owner.username} (ID: ${eventType.owner.id})`);

    const formattedBusyTimes = detailedBusyTimes.map((busy) => ({
      start: dayjs(busy.start),
      end: dayjs(busy.end),
    }));

    const dateRangesInWhichUserIsAvailable = subtract(dateRanges, formattedBusyTimes);
    const dateRangesInWhichUserIsAvailableWithoutOOO = subtract(oooExcludedDateRanges, formattedBusyTimes);

    const result = {
      busy: detailedBusyTimes,
      timeZone: finalTimezone,
      dateRanges: dateRangesInWhichUserIsAvailable,
      oooExcludedDateRanges: dateRangesInWhichUserIsAvailableWithoutOOO,
      workingHours,
      datesOutOfOffice,
    };

    log.debug(
      `EventType: ${eventType.id} | User: ${eventType.owner.username} (ID: ${eventType.owner.id}) - Result: ${safeStringify(result)}`
    );

    return result;
  }

  // TODO: Merge with the getUserAvailabilityFromEventType
  async _getUserAvailabilityFromUserObject(
    params: GetUserAvailabilityParams & {user: NonNullable<UserForAvailabilityCheck>},
  ): Promise<GetUserAvailabilityResult> {
    const {
      dateFrom,
      dateTo,
      user,
      afterEventBuffer,
      beforeEventBuffer,
      duration,
      bypassBusyCalendarTimes = false,
      silentlyHandleCalendarFailures = false,
      mode = "none",
      withSource = false,
    } = params;

    const availability = user.availability;
    if (!availability) {
      throw new HttpError({ statusCode: 400, message: ErrorCode.AvailabilityNotFoundInSchedule });
    }

    let finalTimezone: string = user.timeZone;

    const workingHours = getWorkingHours({ timeZone: finalTimezone }, availability);

    const outOfOfficeDays =
      (await this.dependencies.oooRepo.findUserOOODays({
        userId: user.id,
        dateFrom: dateFrom.toISOString(),
        dateTo: dateTo.toISOString(),
      }));

    const datesOutOfOffice: IOutOfOfficeData = this.calculateOutOfOfficeRanges(outOfOfficeDays, availability);

    const holidayBlockedDates = await this.calculateHolidayBlockedDates(
      user.id,
      dateFrom.toDate(),
      dateTo.toDate(),
      availability
    );

    for (const [date, holidayData] of Object.entries(holidayBlockedDates)) {
      if (!datesOutOfOffice[date]) {
        datesOutOfOffice[date] = holidayData;
      }
    }

    const travelSchedules: {
      startDate: Dayjs;
      endDate?: Dayjs;
      timeZone: string;
    }[] = user.travelSchedules.map((schedule) => {
          let endDate: Dayjs | undefined;
          if (schedule.endDate) {
            endDate = dayjs(schedule.endDate);
          }
          return {
            startDate: dayjs(schedule.startDate),
            endDate,
            timeZone: schedule.timeZone,
          };
        });

    const { dateRanges, oooExcludedDateRanges } = buildDateRanges({
      dateFrom,
      dateTo,
      availability,
      timeZone: finalTimezone,
      travelSchedules,
      outOfOffice: datesOutOfOffice,
    });

    if (dateRanges.length === 0)
      return {
        busy: [],
        timeZone: finalTimezone,
        dateRanges: [],
        oooExcludedDateRanges: [],
        workingHours: [],
        datesOutOfOffice: undefined,
      };

    // TODO: only query what we need after applying limits (shrink date range)
    const getBusyTimesStart = dateFrom.toISOString();
    const getBusyTimesEnd = dateTo.toISOString();

    const selectedCalendars = user.userLevelSelectedCalendars;

    let busyTimes = [];
    try {
      const busyTimesService = getBusyTimesService();
      busyTimes = await busyTimesService.getBusyTimes({
        credentials: user.credentials,
        startTime: getBusyTimesStart,
        endTime: getBusyTimesEnd,
        userId: user.id,
        userEmail: user.email,
        username: `${user.username}`,
        beforeEventBuffer,
        afterEventBuffer,
        selectedCalendars,
        rescheduleUid: null,
        duration,
        currentBookings: null,
        bypassBusyCalendarTimes,
        silentlyHandleCalendarFailures,
        mode,
      });
    } catch (error) {
      log.error(`Error fetching busy times for user ${user.username}:`, error);
      return {
        busy: [],
        timeZone: finalTimezone,
        dateRanges: [],
        oooExcludedDateRanges: [],
        workingHours: [],
        datesOutOfOffice: undefined,
      };
    }

    const detailedBusyTimesWithSource: EventBusyDetails[] =
      busyTimes.map((a) => ({
        ...a,
        start: dayjs(a.start).toISOString(),
        end: dayjs(a.end).toISOString(),
        title: a.title,
        source: a.source,
      }));

    const detailedBusyTimes: UserAvailabilityBusyDetails[] = withSource
      ? detailedBusyTimesWithSource
      : detailedBusyTimesWithSource.map(({ source, ...rest }) => rest);

    log.debug(
      ` User: ${user.username} (ID: ${user.id})`);

    const formattedBusyTimes = detailedBusyTimes.map((busy) => ({
      start: dayjs(busy.start),
      end: dayjs(busy.end),
    }));

    const dateRangesInWhichUserIsAvailable = subtract(dateRanges, formattedBusyTimes);
    const dateRangesInWhichUserIsAvailableWithoutOOO = subtract(oooExcludedDateRanges, formattedBusyTimes);

    const result = {
      busy: detailedBusyTimes,
      timeZone: finalTimezone,
      dateRanges: dateRangesInWhichUserIsAvailable,
      oooExcludedDateRanges: dateRangesInWhichUserIsAvailableWithoutOOO,
      workingHours,
      datesOutOfOffice,
    };

    log.debug(
      `User: ${user.username} (ID: ${user.id}) - Result: ${safeStringify(result)}`
    );

    return result;
  }

  getUserAvailabilityFromEventType = withReporting(this._getUserAvailabilityFromEventType.bind(this), "getUserAvailabilityFromEventType");
  getUserAvailabilityFromUserObject = withReporting(this._getUserAvailabilityFromUserObject.bind(this), "getUserAvailabilityFromUserObject");

  getPeriodStartDatesBetween = withReporting(
    (dateFrom: Dayjs, dateTo: Dayjs, period: IntervalLimitUnit, timeZone?: string) =>
      getPeriodStartDatesBetweenUtil(dateFrom, dateTo, period, timeZone),
    "getPeriodStartDatesBetween"
  );

  calculateOutOfOfficeRanges(
    outOfOfficeDays: (Pick<OutOfOfficeEntry, "id" | "start" | "end" | "notes" | "showNotePublicly"> & {
    user: Pick<User, "id" | "name">;
    reason: Pick<OutOfOfficeReason, "id" | "emoji" | "reason"> | null;
  })[],
    availability: GetUserAvailabilityParamsDTO["availability"]
  ): IOutOfOfficeData {
    if (!outOfOfficeDays || outOfOfficeDays.length === 0) {
      return {};
    }

    return outOfOfficeDays.reduce(
      (acc: IOutOfOfficeData, { start, end, user, reason, notes, showNotePublicly }) => {
        // here we should use startDate or today if start is before today
        // consider timezone in start and end date range
        const startDateRange = dayjs(start).utc().isBefore(dayjs().startOf("day").utc())
          ? dayjs().utc().startOf("day")
          : dayjs(start).utc().startOf("day");

        // get number of day in the week and see if it's on the availability
        const flattenDays = Array.from(
          new Set(availability.flatMap((a) => ("days" in a ? a.days : [])))
        ).sort((a, b) => a - b);

        const endDateRange = dayjs(end).utc().endOf("day");

        for (let date = startDateRange; date.isBefore(endDateRange); date = date.add(1, "day")) {
          const dayNumberOnWeek = date.day();

          if (!flattenDays?.includes(dayNumberOnWeek)) {
            continue; // Skip to the next iteration if day not found in flattenDays
          }
          // null notes if not to be shown publicly
          if (!showNotePublicly) {
            notes = null;
          }

          acc[date.format("YYYY-MM-DD")] = {
            // @TODO:  would be good having start and end availability time here, but for now should be good
            // you can obtain that from user availability defined outside of here
            fromUser: { id: user.id, displayName: user.name },
            reason: reason?.reason || null,
            emoji: reason?.emoji || null,
            notes,
            showNotePublicly,
          };
        }

        return acc;
      },
      {}
    );
  }

  async calculateHolidayBlockedDates(
    userId: number,
    startDate: Date,
    endDate: Date,
    availability: GetUserAvailabilityParamsDTO["availability"]
  ): Promise<IOutOfOfficeData> {
    const holidaySettings = await this.dependencies.holidayRepo.findUserSettingsSelect({
      userId,
      select: {
        countryCode: true,
        disabledIds: true,
      },
    });

    if (!holidaySettings || !holidaySettings.countryCode) {
      return {};
    }

    // Holidays are stored as midnight UTC (e.g., 2025-12-25T00:00:00Z).
    // When checking availability for a specific booking slot (e.g., 10:00-11:00),
    // we need to expand the date range to include the full day so holidays are found.
    // Otherwise, a booking at 10:00 wouldn't find a holiday stored at 00:00.
    const startOfDay = dayjs(startDate).utc().startOf("day").toDate();
    const endOfDay = dayjs(endDate).utc().endOf("day").toDate();

    const holidayService = getHolidayService();
    const holidayDates = await holidayService.getHolidayDatesInRange(
      holidaySettings.countryCode,
      holidaySettings.disabledIds,
      startOfDay,
      endOfDay
    );

    if (holidayDates.length === 0) {
      return {};
    }

    // Match OOO pattern: get working days from availability
    const flattenDays = Array.from(new Set(availability.flatMap((a) => ("days" in a ? a.days : [])))).sort(
      (a, b) => a - b
    );

    const result: IOutOfOfficeData = {};

    for (const { date, holiday } of holidayDates) {
      // Match OOO pattern: use dayjs.utc() to parse date string and get day of week
      const dayOfWeek = dayjs.utc(date).day();

      if (!flattenDays.includes(dayOfWeek)) {
        continue;
      }

      // Match OOO pattern: key by the date string (already in YYYY-MM-DD UTC format)
      result[date] = {
        fromUser: null,
        toUser: null,
        reason: holiday.name,
        emoji: getHolidayEmoji(holiday.name),
      };
    }

    return result;
  }
}
