import { z } from "zod";

export const ZSetSMSLockState = z.object({
  userId: z.number().optional(),
  username: z.string().optional(),
  lock: z.boolean(),
});

export type TSetSMSLockState = z.infer<typeof ZSetSMSLockState>;
