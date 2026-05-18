import type { Prisma } from "@calcom/prisma/client";
import type {CredentialForCalendarServiceSelect} from "@calcom/prisma/selects/credential";

/*
 * The logic on this it's just using Credential Type doesn't reflect that some fields can be
 * null sometimes, so with this we should get correct type.
 * Also there may be a better place to save this.
 */
export type CredentialPayload = Prisma.CredentialGetPayload<{
  select: CredentialForCalendarServiceSelect;
}> & {
  appName?: string;
};

export type CredentialFrontendPayload = Omit<CredentialPayload, "key" | "encryptedKey"> & {
  /** We should type error if keys are leaked to the frontend */
  key?: never;
  encryptedKey?: never;
};
