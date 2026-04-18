import { z } from "zod";

export const bookingNotificationTaskSchema = z.object({
  bookingId: z.number(),
  conferenceCredentialId: z.number().optional(),
});
