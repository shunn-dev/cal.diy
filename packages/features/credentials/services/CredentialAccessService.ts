import { CredentialRepository } from "@calcom/features/credentials/repositories/CredentialRepository";
import { HttpError } from "@calcom/lib/http-error";

type CredentialAccessInput = {
  credentialId: number;
  loggedInUserId: number;
  bookingOwnerId: number | null;
};

/**
 * Ensures that a credential is accessible by the logged-in user or booking owner.
 */
export async function ensureAccessible(input: CredentialAccessInput): Promise<void> {
  const credential = await checkCredentialExists(input.credentialId);

  if (checkUserOwnership(credential, input.loggedInUserId)) {
    return;
  }

  if (checkBookingOwnerOwnership(credential, input.bookingOwnerId)) {
    return;
  }
}

async function checkCredentialExists(credentialId: number) {
  const credential = await CredentialRepository.findFirstByIdWithKeyAndUser({
    id: credentialId,
  });

  if (!credential) {
    throw new HttpError({
      statusCode: 404,
      message: "Credential not found",
    });
  }

  return credential;
}

function checkUserOwnership(
  credential: Awaited<ReturnType<typeof CredentialRepository.findFirstByIdWithKeyAndUser>>,
  loggedInUserId: number
): boolean {
  return credential?.userId === loggedInUserId;
}

function checkBookingOwnerOwnership(
  credential: Awaited<ReturnType<typeof CredentialRepository.findFirstByIdWithKeyAndUser>>,
  bookingOwnerId: number | null
): boolean {
  return bookingOwnerId !== null && credential?.userId === bookingOwnerId;
}
