import type { LocationObject } from "@calcom/app-store/locations";
import { getBookingFieldsWithSystemFields } from "@calcom/features/bookings/lib/getBookingFields";
import type { DefaultEvent } from "@calcom/features/eventtypes/lib/defaultEvents";
import { ErrorCode } from "@calcom/lib/errorCodes";
import { parseRecurringEvent } from "@calcom/lib/isRecurringEvent";
import { prisma } from "@calcom/prisma";
import type { Prisma } from "@calcom/prisma/client";
import {
  customInputSchema,
  EventTypeMetaDataSchema,
} from "@calcom/prisma/zod-utils";

const getEventTypesFromDBSelect = {
  id: true,
  customInputs: true,
  disableGuests: true,
  useBookerTimezone: true,
  disableRescheduling: true,
  minimumRescheduleNotice: true,
  disableCancelling: true,
  slug: true,
  bookingFields: true,
  title: true,
  length: true,
  eventName: true,
  description: true,
  periodType: true,
  periodStartDate: true,
  periodEndDate: true,
  periodDays: true,
  periodCountCalendarDays: true,
  lockTimeZoneToggleOnBookingPage: true,
  lockedTimeZone: true,
  requiresConfirmation: true,
  requiresBookerEmailVerification: true,
  maxLeadThreshold: true,
  minimumBookingNotice: true,
  maxActiveBookingsPerBooker: true,
  maxActiveBookingPerBookerOfferReschedule: true,
  ownerUserId: true,
  price: true,
  currency: true,
  metadata: true,
  destinationCalendar: true,
  hideCalendarNotes: true,
  hideCalendarEventDetails: true,
  hideOrganizerEmail: true,
  recurringEvent: true,
  bookingLimits: true,
  durationLimits: true,
  beforeEventBuffer: true,
  customReplyToEmail: true,
  afterEventBuffer: true,
  useEventTypeDestinationCalendarEmail: true,
  owner: {
    select: {
      id: true,
    },
  },
  locations: true,
  timeZone: true,
  availability: {
    select: {
      date: true,
      startTime: true,
      endTime: true,
      days: true,
    },
  },
  secondaryEmailId: true,
  secondaryEmail: {
    select: {
      id: true,
      email: true,
    },
  },
  useEventLevelSelectedCalendars: true,
} satisfies Prisma.EventTypeSelect;

export const getEventTypesFromDB = async (eventTypeId: number) => {
  const eventType = await prisma.eventType.findUniqueOrThrow({
    where: {
      id: eventTypeId,
    },
    select: getEventTypesFromDBSelect,
  });

  if (!eventType) {
    throw new Error(ErrorCode.EventTypeNotFound);
  }


  return {
    ...eventType,
    metadata: EventTypeMetaDataSchema.parse(eventType?.metadata || {}),
    recurringEvent: parseRecurringEvent(eventType?.recurringEvent),
    customInputs: customInputSchema.array().parse(eventType?.customInputs || []),
    locations: (eventType?.locations ?? []) as LocationObject[],
    bookingFields: getBookingFieldsWithSystemFields(eventType),
  };
};

export type getEventTypeResponse = Awaited<ReturnType<typeof getEventTypesFromDB>>;

export type NewBookingEventType = DefaultEvent | getEventTypeResponse;
