import { CredentialRepository } from "@calcom/features/credentials/repositories/CredentialRepository";
import { prisma } from "@calcom/prisma";
import type { SelectedCalendar } from "@calcom/prisma/client";
import { credentialForCalendarServiceSelect } from "@calcom/prisma/selects/credential";

export async function getUsersCredentialsIncludeServiceAccountKey(user: { id: number; email: string }) {
  return prisma.credential.findMany({
    where: {
      userId: user.id,
    },
    select: credentialForCalendarServiceSelect,
    orderBy: {
      id: "asc",
    },
  });
}

export async function getUsersCredentials(user: { id: number; email: string }) {
  return getUsersCredentialsIncludeServiceAccountKey(user);
}

export async function getCredentialForSelectedCalendar({ credentialId }: Partial<SelectedCalendar>) {
  if (credentialId) {
    const credentialRepository = new CredentialRepository(prisma);
    const credential = await credentialRepository.findByCredentialId(credentialId);
    return credential ?? undefined;
  }
  return undefined;
}
