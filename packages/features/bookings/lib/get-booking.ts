import slugify from "@calcom/lib/slugify";
import { prisma } from "@calcom/prisma";
import type { Prisma } from "@calcom/prisma/client";

type BookingSelect = {
  description: true;
  customInputs: true;
  attendees: {
    select: {
      email: true;
      name: true;
    };
  };
  location: true;
};

// Backward Compatibility for booking created before we had managed booking questions
function getResponsesFromOldBooking(
  rawBooking: Prisma.BookingGetPayload<{
    select: BookingSelect;
  }>
) {
  const customInputs = rawBooking.customInputs || {};
  const responses = Object.keys(customInputs).reduce((acc, label) => {
    acc[slugify(label) as keyof typeof acc] = customInputs[label as keyof typeof customInputs];
    return acc;
  }, {});
  return {
    // It is possible to have no attendees in a booking when the booking is cancelled.
    name: rawBooking.attendees[0]?.name || "Nameless",
    email: rawBooking.attendees[0]?.email || "",
    guests: rawBooking.attendees.slice(1).map((attendee) => {
      return attendee.email;
    }),
    notes: rawBooking.description || "",
    location: {
      value: rawBooking.location || "",
      optionValue: rawBooking.location || "",
    },
    ...responses,
  };
}

export async function getBooking(uid: string) {
  const rawBooking = await prisma.booking.findUnique({
    where: {
      uid,
    },
    select: {
      id: true,
      uid: true,
      startTime: true,
      endTime: true,
      description: true,
      customInputs: true,
      responses: true,
      smsReminderNumber: true,
      location: true,
      eventTypeId: true,
      status: true,
      userId: true,
      eventType: {
        select: {
          disableRescheduling: true,
          minimumRescheduleNotice: true,
        },
      },
      attendees: {
        select: {
          email: true,
          name: true,
        },
        orderBy: {
          id: "asc",
        },
      },
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });

  if (!rawBooking) {
    return null;
  }

  const booking = getBookingWithResponses(rawBooking);

  if (booking) {
    // FIXME: @NOTE: had to do this because Server side cant return [Object objects]
    // probably fixable with json.stringify -> json.parse
    booking.startTime = (booking?.startTime as Date)?.toISOString() as unknown as Date;
    booking.endTime = (booking?.endTime as Date)?.toISOString() as unknown as Date;
  }

  return booking;
}

export type GetBookingType = Awaited<ReturnType<typeof getBooking>>;

export const getBookingWithResponses = <
  T extends Prisma.BookingGetPayload<{
    select: BookingSelect & {
      responses: true;
    };
  }>,
>(
  booking: T
) => {
  return {
    ...booking,
    responses: booking.responses || getResponsesFromOldBooking(booking),
  } as Omit<T, "responses"> & { responses: Record<string, any> };
};

export default getBooking;

export const getMultipleDurationValue = (
  multipleDurationConfig: number[] | undefined,
  queryDuration: string | string[] | undefined,
  defaultValue: number
) => {
  if (!multipleDurationConfig) return null;
  if (multipleDurationConfig.includes(Number(queryDuration))) return Number(queryDuration);
  return defaultValue;
};
