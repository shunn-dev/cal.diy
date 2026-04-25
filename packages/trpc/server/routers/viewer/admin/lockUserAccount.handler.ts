import { sendEmailVerification } from "@calcom/features/auth/lib/verifyEmail";
import { prisma } from "@calcom/prisma";
import type { TrpcSessionUser } from "../../../types";
import type { TAdminLockUserAccountSchema } from "./lockUserAccount.schema";

type GetOptions = {
  ctx: {
    user: NonNullable<TrpcSessionUser>;
  };
  input: TAdminLockUserAccountSchema;
};

const lockUserAccountHandler = async ({ input }: GetOptions) => {
  const { userId, locked } = input;

  const user = await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      locked,
    },
    select: {
      id: true,
      email: true,
      username: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  if (!locked) {
    await sendEmailVerification({
      email: user.email,
      username: user.username || "",
    });
  }

  return {
    success: true,
    userId,
    locked,
  };
};

export default lockUserAccountHandler;
