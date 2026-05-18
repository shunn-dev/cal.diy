import short from "short-uuid";
import { v5 as uuidv5 } from "uuid";

import dayjs from "@calcom/dayjs";
import { getRescheduleLink } from "@calcom/lib/CalEventParser";
import { getTranslation } from "@calcom/i18n/server";
import prisma from "@calcom/prisma";
import type { Prisma } from "@calcom/prisma/client";
import type { CalendarEvent } from "@calcom/types/Calendar";

import { CalendarEventClass } from "./class";

const translator = short();
const ownerSelect = {
  id: true,
  email: true,
  name: true,
  username: true,
  timeZone: true,
  credentials: true,
  bufferTime: true,
  destinationCalendar: true,
  locale: true,
} satisfies Prisma.UserSelect;

// Single source of truth for user type
type Owner = Prisma.UserGetPayload<{ select: typeof ownerSelect }>;

// Base fields that are common between attendees and team members
interface PersonAttendeeCommonFields {
  id: number;
  email: string;
  name: string | null;
  locale: string | null;
  timeZone: string;
  username: string | null;
}

// Team members extend the common fields with language
interface TeamMember extends PersonAttendeeCommonFields {
  language: {
    translate: any;
    locale: string;
  };
}

interface ICalendarEventBuilder {
  calendarEvent: CalendarEventClass;
  eventType: Awaited<ReturnType<CalendarEventBuilder["getEventFromEventId"]>>;
  owner: Owner;
  attendeesList: PersonAttendeeCommonFields[];
  teamMembers: TeamMember[];
  rescheduleLink: string;
}

export class CalendarEventBuilder implements ICalendarEventBuilder {
  calendarEvent!: CalendarEventClass;
  eventType!: ICalendarEventBuilder["eventType"];
  owner!: ICalendarEventBuilder["owner"];
  attendeesList: ICalendarEventBuilder["attendeesList"] = [];
  teamMembers: ICalendarEventBuilder["teamMembers"] = [];
  rescheduleLink!: string;

  constructor() {
    this.reset();
  }

  private reset() {
    this.calendarEvent = new CalendarEventClass();
  }

  public init(initProps: CalendarEventClass) {
    this.calendarEvent = new CalendarEventClass(initProps);
  }

  public setEventType(eventType: ICalendarEventBuilder["eventType"]) {
    this.eventType = eventType;
  }

  public async buildEventObjectFromInnerClass(eventId: number) {
    const resultEvent = await this.getEventFromEventId(eventId);
    if (resultEvent) {
      this.eventType = resultEvent;
    }
  }

  public async buildOwnerFromInnerClass() {
    if (!this.eventType) {
      throw new Error("exec BuildEventObjectFromInnerClass before calling this function");
    }
      const owner = await this.getUserById(this.eventType.ownerUserId);
      if (!owner) {
        throw new Error("buildUsersFromInnerClass.eventTypeUser.notFound");
      }
    this.setOwner(owner);
  }

  public buildAttendeesList() {
    // Language Function was set on builder init
    this.attendeesList = [
      ...(this.calendarEvent.attendees as unknown as PersonAttendeeCommonFields[]),
      ...this.teamMembers,
    ];
  }

  private async getUserById(userId: number): Promise<Owner> {
    try {
      return await prisma.user.findUniqueOrThrow({
        where: { id: userId },
        select: ownerSelect,
      });
    } catch (error) {
      throw new Error("getUsersById.users.notFound");
    }
  }

  private async getEventFromEventId(eventTypeId: number) {
    try {
      return await prisma.eventType.findUniqueOrThrow({
        where: { id: eventTypeId },
        select: {
          id: true,
          description: true,
          slug: true,
          title: true,
          length: true,
          eventName: true,
          periodType: true,
          periodStartDate: true,
          periodEndDate: true,
          periodDays: true,
          periodCountCalendarDays: true,
          requiresConfirmation: true,
          ownerUserId: true,
          price: true,
          currency: true,
          metadata: true,
          destinationCalendar: true,
          hideCalendarNotes: true,
          hideCalendarEventDetails: true,
          disableCancelling: true,
          disableRescheduling: true,
        },
      });
    } catch (error) {
      throw new Error("Error while getting eventType");
    }
  }

  public buildUIDCalendarEvent() {
    if (!this.owner) {
      throw new Error("call buildOwner before calling this function");
    }
    const mainOrganizer = this.owner;
    if (!mainOrganizer?.username) {
      throw new Error("Organizer username is required");
    }
    const seed = `${mainOrganizer.username}:${dayjs(this.calendarEvent.startTime)
      .utc()
      .format()}:${new Date().getTime()}`;
    const uid = translator.fromUUID(uuidv5(seed, uuidv5.URL));
    this.calendarEvent.uid = uid;
  }

  public setLocation(location: CalendarEventClass["location"]) {
    this.calendarEvent.location = location;
  }

  public setUId(uid: CalendarEventClass["uid"]) {
    this.calendarEvent.uid = uid;
  }

  public setDestinationCalendar(destinationCalendar: CalendarEventClass["destinationCalendar"]) {
    this.calendarEvent.destinationCalendar = destinationCalendar;
  }

  public setHideCalendarNotes(hideCalendarNotes: CalendarEventClass["hideCalendarNotes"]) {
    this.calendarEvent.hideCalendarNotes = hideCalendarNotes;
  }

  public setHideCalendarEventDetails(
    hideCalendarEventDetails: CalendarEventClass["hideCalendarEventDetails"]
  ) {
    this.calendarEvent.hideCalendarEventDetails = hideCalendarEventDetails;
  }

  public setDescription(description: CalendarEventClass["description"]) {
    this.calendarEvent.description = description;
  }

  public setNotes(notes: CalendarEvent["additionalNotes"]) {
    this.calendarEvent.additionalNotes = notes;
  }

  public setCancellationReason(cancellationReason: CalendarEventClass["cancellationReason"]) {
    this.calendarEvent.cancellationReason = cancellationReason;
  }

  public setOwner(owner: Owner) {
    this.owner = owner;
  }

  public async setOwnerFromId(ownerId: Owner["id"]) {
    try {
      const resultOwner = await this.getUserById(ownerId);
      this.setOwner(resultOwner);
    } catch (error) {
      throw new Error("getOwnerById.owner.notFound");
    }
  }

  public buildRescheduleLink({
    allowRescheduleForCancelledBooking = false,
  }: {
    allowRescheduleForCancelledBooking?: boolean;
  } = {}) {
    try {
      this.rescheduleLink = getRescheduleLink({
        calEvent: this.calendarEvent,
        allowRescheduleForCancelledBooking,
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`buildRescheduleLink.error: ${error.message}`);
      }
    }
  }
}
