import { prisma } from "@calcom/prisma";
import type {
  Booking,
  EventType,
  BookingReference,
  Attendee,
  Credential,
  DestinationCalendar,
  User,
} from "@calcom/prisma/client";

import { TRPCError } from "@trpc/server";

import authedProcedure from "../../../procedures/authedProcedure";
import { commonBookingSchema } from "./types";

export const bookingsProcedure = authedProcedure
  .input(commonBookingSchema)
  .use(async ({ ctx, input, next }) => {
    // Endpoints that just read the logged in user's data - like 'list' don't necessary have any input
    const { bookingId } = input;
    const bookingInclude = {
      attendees: true,
      eventType: true,
      destinationCalendar: true,
      references: true,
      user: {
        include: {
          destinationCalendar: true,
          credentials: true,
        },
      },
    };

    const bookingByBeingOrganizer = await prisma.booking.findFirst({
      where: {
        id: bookingId,
        userId: ctx.user.id,
      },
      include: bookingInclude,
    }) ;

    if (!bookingByBeingOrganizer) throw new TRPCError({ code: "UNAUTHORIZED" });

    return next({ ctx: { booking: bookingByBeingOrganizer } satisfies BookingsProcedureContext });
  });

export type BookingsProcedureContext = {
  booking: Booking & {
    attendees: Attendee[];
    eventType:
      | EventType
      | null;
    destinationCalendar: DestinationCalendar | null;
    references: BookingReference[];
    user:
      | (User & {
          destinationCalendar: DestinationCalendar | null;
          credentials: Credential[];
        })
      | null;
  };
};
