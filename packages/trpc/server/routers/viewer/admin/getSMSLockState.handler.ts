import { prisma } from "@calcom/prisma";
import { SMSLockState } from "@calcom/prisma/enums";

import type { TrpcSessionUser } from "../../../types";

type GetOptions = {
  ctx: {
    user: NonNullable<TrpcSessionUser>;
  };
};

const getSMSLockState = async ({ ctx }: GetOptions) => {
  const userSelect = {
    id: true,
    smsLockState: true,
    email: true,
    username: true,
    name: true,
    avatarUrl: true,
  };

  const lockedUsers = await prisma.user.findMany({
    where: {
      smsLockState: SMSLockState.LOCKED,
    },
    select: userSelect,
  });
  const reviewNeededUsers = await prisma.user.findMany({
    where: {
      smsLockState: SMSLockState.REVIEW_NEEDED,
    },
    select: userSelect,
  });

  const resultObj = {
    users: {
      locked: lockedUsers,
      reviewNeeded: reviewNeededUsers,
    },
  };

  return resultObj;
};

export default getSMSLockState;
