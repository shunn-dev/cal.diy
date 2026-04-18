import type { User } from "@calcom/prisma/client";
import { z } from "zod";

export type PersonAttendeeCommonFields = Pick<
  User,
  "id" | "email" | "name" | "locale" | "timeZone" | "username"
> & { phoneNumber?: string | null };

// Common data for all endpoints
export const commonBookingSchema = z.object({
  bookingId: z.number(),
});
