import { UserRepository } from "@calcom/features/users/repositories/UserRepository";
import { WEBAPP_URL } from "@calcom/lib/constants";
import logger from "@calcom/lib/logger";
import { safeStringify } from "@calcom/lib/safeStringify";
import prisma from "@calcom/prisma";
import { userMetadata } from "@calcom/prisma/zod-utils";
import type { GetServerSidePropsContext, NextApiRequest } from "next";
import type { Session } from "next-auth";

type Maybe<T> = T | null | undefined;

export type SessionContext = {
  req?: NextApiRequest | GetServerSidePropsContext["req"];
  locale?: string;
  session?: Session | null;
};

async function getUserFromSession(ctx: SessionContext, session: Maybe<Session>) {
  if (!session) {
    return null;
  }

  if (!session.user?.id) {
    return null;
  }

  const userRepo = new UserRepository(prisma);
  const user = await userRepo.findUnlockedUserForSession({ userId: session.user.id });

  if (!user) {
    return null;
  }

  logger.debug(
    `getUserFromSession: user - ${ctx.req?.url}`,
    safeStringify({ user })
  );

  const { email, username, id, uuid } = user;

  const userMetaData = userMetadata.parse(user.metadata || {});
  // This helps to prevent reaching the 4MB payload limit by avoiding base64 and instead passing the avatar url

  const locale = user?.locale ?? ctx.locale ?? "en";

  return {
    ...user,
    avatar: `${WEBAPP_URL}/${user.username}/avatar.png`,
    id,
    uuid,
    email,
    username,
    locale,
    defaultBookerLayouts: userMetaData?.defaultBookerLayouts || null,
    requiresBookerEmailVerification: user.requiresBookerEmailVerification,
  };
}

export type UserFromSession = Awaited<ReturnType<typeof getUserFromSession>>;

export const getSession = async (ctx: SessionContext) => {
  const { req } = ctx;
  const { getServerSession } = await import("@calcom/features/auth/lib/getServerSession");
  return req ? await getServerSession({ req }) : null;
};

export const getUserSession = async (ctx: SessionContext) => {
  /**
   * It is possible that the session and user have already been added to the context by a previous middleware
   * or when creating the context
   */
  const session = ctx.session || (await getSession(ctx));
  const user = session ? await getUserFromSession(ctx, session) : null;

  return { user, session };
};
