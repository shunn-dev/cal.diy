import { getTranslation } from "@calcom/i18n/server";
import { DEFAULT_AVAILABILITY, getAvailabilityFromSchedule } from "@calcom/lib/availability";
import logger from "@calcom/lib/logger";
import { withSelectedCalendars } from "@calcom/lib/server/withSelectedCalendars";
import type { PrismaClient } from "@calcom/prisma";
import type { DestinationCalendar, SelectedCalendar, User as UserType } from "@calcom/prisma/client";
import { Prisma } from "@calcom/prisma/client";
import { BookingStatus } from "@calcom/prisma/enums";
import { credentialForCalendarServiceSelect } from "@calcom/prisma/selects/credential";
import { userSelect as prismaUserSelect } from "@calcom/prisma/selects/user";
import { userMetadata } from "@calcom/prisma/zod-utils";
import type { z } from "zod";

export type { UserWithLegacySelectedCalendars } from "@calcom/lib/server/withSelectedCalendars";
export { withSelectedCalendars };
export type UserAdminTeams = number[];

export type SessionUser = {
  id: number;
  username: string | null;
  name: string | null;
  email: string;
  emailVerified: Date | null;
  bio: string | null;
  avatarUrl: string | null;
  timeZone: string;
  weekStart: string;
  startTime: number;
  endTime: number;
  defaultScheduleId: number | null;
  bufferTime: number;
  theme: string | null;
  appTheme: string | null;
  createdDate: Date;
  hideBranding: boolean;
  twoFactorEnabled: boolean;
  identityProvider: string | null;
  identityProviderId: string | null;
  brandColor: string | null;
  darkBrandColor: string | null;
  movedToProfileId: number | null;
  completedOnboarding: boolean;
  destinationCalendar: DestinationCalendar | null;
  locale: string;
  timeFormat: number | null;
  trialEndsAt: Date | null;
  metadata: z.infer<typeof userMetadata>;
  role: string;
  allowDynamicBooking: boolean;
  allowSEOIndexing: boolean;
  receiveMonthlyDigestEmail: boolean;
  requiresBookerEmailVerification: boolean;
  allSelectedCalendars: SelectedCalendar[];
  userLevelSelectedCalendars: SelectedCalendar[];
};

const log = logger.getSubLogger({ prefix: ["[repository/user]"] });

export const ORGANIZATION_ID_UNKNOWN = "ORGANIZATION_ID_UNKNOWN";

const userSelect = {
  id: true,
  uuid: true,
  username: true,
  name: true,
  email: true,
  emailVerified: true,
  bio: true,
  avatarUrl: true,
  timeZone: true,
  weekStart: true,
  bufferTime: true,
  theme: true,
  createdDate: true,
  completedOnboarding: true,
  locale: true,
  timeFormat: true,
  twoFactorSecret: true,
  twoFactorEnabled: true,
  backupCodes: true,
  identityProviderId: true,
  invitedTo: true,
  brandColor: true,
  darkBrandColor: true,
  allowSEOIndexing: true,
  requiresBookerEmailVerification: true,
  verified: true,
  locked: true,
  metadata: true,
  lastActiveAt: true,
  identityProvider: true,
} satisfies Prisma.UserSelect;

export class UserRepository {
  constructor(private prismaClient: PrismaClient) {}

  async findUserByUsername( username: string ) {
    return (
      await this.prismaClient.user.findFirst({
        select: userSelect,
        where: {
          username
        },
      })
    );
  }

  async findByEmail({ email }: { email: string }) {
    const user = await this.prismaClient.user.findUnique({
      where: {
        email: email.toLowerCase(),
      },
      select: userSelect,
    });
    return user;
  }

  async findManyByEmailsWithEmailVerificationSettings({ emails }: { emails: string[] }) {
    const normalizedEmails = emails.map((e) => e.toLowerCase());

    if (!normalizedEmails.length) return [];
    const users = await this.findVerifiedUsersByEmailsRaw(normalizedEmails);

    if (!users.length) return [];
    return users.map((u) => ({
      email: u.email,
      matchedEmail: u.matchedEmail,
      requiresBookerEmailVerification: u.requiresBookerEmailVerification,
    }));
  }

  private async findVerifiedUsersByEmailsRaw(emails: string[]) {
    const emailListSql = Prisma.join(emails.map((e) => Prisma.sql`${e}`));
    return this.prismaClient.$queryRaw<
      Array<{
        id: number;
        email: string;
        matchedEmail: string;
        requiresBookerEmailVerification: boolean;
      }>
    >(Prisma.sql`
      SELECT
        u."id",
        u."email",
        u."email" AS "matchedEmail",
        u."requiresBookerEmailVerification"
      FROM
        "public"."users" AS u
      WHERE
        u."email" IN (${emailListSql})
        AND u."emailVerified" IS NOT NULL
        AND u."locked" = FALSE
      UNION
      SELECT
        u."id",
        u."email",
        t0."email" AS "matchedEmail",
        u."requiresBookerEmailVerification"
      FROM
        "public"."users" AS u
      INNER JOIN "public"."SecondaryEmail" AS t0
        ON t0."userId" = u."id"
      WHERE
        t0."email" IN (${emailListSql})
        AND t0."emailVerified" IS NOT NULL
        AND u."locked" = FALSE
    `);
  }

  async findByEmailAndIncludePassword({ email }: { email: string }) {
    const user = await this.prismaClient.user.findUnique({
      where: {
        email: email.toLowerCase(),
      },
      select: {
        locked: true,
        id: true,
        uuid: true,
        username: true,
        name: true,
        email: true,
        metadata: true,
        identityProvider: true,
        password: true,
        twoFactorEnabled: true,
        twoFactorSecret: true,
        backupCodes: true,
        locale: true,
        createdDate: true,
      },
    });

    if (!user) {
      return null;
    }

    return user;
  }

  async findById({ id }: { id: number }) {
    const user = await this.prismaClient.user.findUnique({
      where: {
        id,
      },
      select: userSelect,
    });

    if (!user) {
      return null;
    }
    return {
      ...user,
      metadata: userMetadata.parse(user.metadata),
    };
  }

  async findSecondaryEmailByUserIdAndEmail({ userId, email }: { userId: number; email: string }) {
    return this.prismaClient.secondaryEmail.findUnique({
      where: {
        userId_email: {
          userId,
          email,
        },
      },
      select: {
        id: true,
        emailVerified: true,
      },
    });
  }

  async findByUuid({ uuid }: { uuid: string }) {
    return this.prismaClient.user.findUnique({
      where: {
        uuid,
      },
      select: {
        name: true,
        email: true,
        avatarUrl: true,
      },
    });
  }

  async findByIds({ ids }: { ids: number[] }) {
    return this.prismaClient.user.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      select: userSelect,
    });
  }

  async findByIdsWithPagination({
    ids,
    search,
    cursor,
    limit,
  }: {
    ids: number[];
    search?: string | null;
    cursor?: number | null;
    limit?: number | null;
  }) {
    const where: Record<string, unknown> = {
      id: cursor ? { in: ids, gt: cursor } : { in: ids },
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }

    const users = await this.prismaClient.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: { id: "asc" },
      ...(limit ? { take: limit + 1 } : {}),
    });

    if (!limit) {
      return { users, nextCursor: undefined, total: users.length };
    }

    const hasMore = users.length > limit;
    const items = hasMore ? users.slice(0, limit) : users;
    const nextCursor = hasMore ? items[items.length - 1].id : undefined;

    // Only count on the first page to avoid an extra query on every scroll
    let total: number | undefined;
    if (!cursor) {
      const countWhere: Record<string, unknown> = {
        id: { in: ids },
      };
      if (search) {
        countWhere.OR = [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ];
      }
      total = await this.prismaClient.user.count({ where: countWhere });
    }

    return { users: items, nextCursor, total };
  }

  async findByUuids({ uuids }: { uuids: string[] }) {
    if (uuids.length === 0) return [];
    return this.prismaClient.user.findMany({
      where: {
        uuid: {
          in: uuids,
        },
      },
      select: {
        id: true,
        uuid: true,
        name: true,
        email: true,
        avatarUrl: true,
      },
    });
  }

  async findByIdOrThrow({ id }: { id: number }) {
    const user = await this.findById({ id });
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }
    return user;
  }

  async swapPrimaryEmailWithSecondaryEmail({
    userId,
    secondaryEmailId,
    oldPrimaryEmail,
    oldPrimaryEmailVerified,
    newPrimaryEmail,
    userUpdateData,
  }: {
    userId: number;
    secondaryEmailId: number;
    oldPrimaryEmail: string;
    oldPrimaryEmailVerified: Date | null;
    newPrimaryEmail: string;
    userUpdateData?: Prisma.UserUpdateInput;
  }) {
    const [, updatedUser] = await this.prismaClient.$transaction([
      this.prismaClient.secondaryEmail.update({
        where: {
          id: secondaryEmailId,
          userId: userId,
        },
        data: {
          email: oldPrimaryEmail,
          emailVerified: oldPrimaryEmailVerified,
        },
      }),
      this.prismaClient.user.update({
        where: { id: userId },
        data: {
          ...userUpdateData,
          email: newPrimaryEmail,
        },
      }),
    ]);

    return updatedUser;
  }

  async create(
    data: Omit<Prisma.UserCreateInput, "password"> & {
      username: string;
      hashedPassword?: string;
      locked: boolean;
    }
  ) {
    const { email, username, locked, hashedPassword, ...rest } = data;

    logger.info("create user", {
      email,
      username,
      locked,
    });
    const t = await getTranslation("en", "common");
    const availability = getAvailabilityFromSchedule(DEFAULT_AVAILABILITY);

    const user = await this.prismaClient.user.create({
      data: {
        username,
        email: email,
        ...(hashedPassword && {
          password: { create: { hash: hashedPassword } },
        }),
        availability: {create: availability},
        locked,
        ...rest,
      },
    });

    return user;
  }

  async updateAvatar({ id, avatarUrl }: { id: number; avatarUrl: string }) {
    // Using updateMany here since if the user already has a profile it would throw an error
    // because no records were found to update the profile picture
    await this.prismaClient.user.updateMany({
      where: {
        id,
        avatarUrl: {
          equals: null,
        },
      },
      data: {
        avatarUrl,
      },
    });
  }
  async findUserWithCredentials({ id }: { id: number }) {
    const user = await this.prismaClient.user.findUnique({
      where: {
        id,
      },
      select: {
        credentials: {
          select: credentialForCalendarServiceSelect,
        },
        timeZone: true,
        id: true,
        selectedCalendars: true,
      },
    });

    if (!user) {
      return null;
    }

    const { credentials, ...userWithSelectedCalendars } = withSelectedCalendars(user);
    return {
      ...userWithSelectedCalendars,
      credentials,
    };
  }

  async findUnlockedUserForSession({ userId }: { userId: number }) {
    const user = await this.prismaClient.user.findUnique({
      where: {
        id: userId,
        // Locked users can't login
        locked: false,
      },
      select: {
        id: true,
        uuid: true,
        username: true,
        name: true,
        email: true,
        emailVerified: true,
        bio: true,
        avatarUrl: true,
        timeZone: true,
        weekStart: true,
        bufferTime: true,
        theme: true,
        appTheme: true,
        createdDate: true,
        twoFactorEnabled: true,
        identityProvider: true,
        identityProviderId: true,
        brandColor: true,
        darkBrandColor: true,
        selectedCalendars: {
          select: {
            id: true,
            eventTypeId: true,
            externalId: true,
            integration: true,
            updatedAt: true,
            googleChannelId: true,
          },
        },
        completedOnboarding: true,
        destinationCalendar: true,
        locale: true,
        timeFormat: true,
        metadata: true,
        allowSEOIndexing: true,
        requiresBookerEmailVerification: true,
      },
    });

    if (!user) {
      return null;
    }

    return withSelectedCalendars(user);
  }

  async getUserStats({ userId }: { userId: number }) {
    const user = await this.prismaClient.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        _count: {
          select: {
            bookings: true,
            // We only need user level selected calendars
            selectedCalendars: {
              where: {
                eventTypeId: null,
              },
            },
            eventTypes: true,
          },
        },
      },
    });

    if (!user) {
      return null;
    }

    const { _count, ...restUser } = user;
    const { selectedCalendars, ...restCount } = _count;
    return {
      ...restUser,
      _count: {
        ...restCount,
        userLevelSelectedCalendars: selectedCalendars,
      },
    };
  }

  async findManyByIdsIncludeDestinationAndSelectedCalendars({ ids }: { ids: number[] }) {
    const users = await this.prismaClient.user.findMany({
      where: { id: { in: ids } },
      include: {
        selectedCalendars: true,
        destinationCalendar: true,
      },
    });
    return users.map(withSelectedCalendars);
  }

  async updateStripeCustomerId({
    id,
    stripeCustomerId,
    existingMetadata,
  }: {
    id: number;
    stripeCustomerId: string;
    existingMetadata: z.infer<typeof userMetadata>;
  }) {
    return this.prismaClient.user.update({
      where: { id },
      data: { metadata: { ...existingMetadata, stripeCustomerId } },
    });
  }

  async findUsersByIds(userIds: number[]) {
    return this.prismaClient.user.findMany({
      where: {
        id: { in: userIds },
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
  }

  async findUsersWithLastBooking({ userIds, eventTypeId }: { userIds: number[]; eventTypeId: number }) {
    return this.prismaClient.user.findMany({
      where: {
        id: {
          in: userIds,
        },
      },
      select: {
        id: true,
        bookings: {
          select: {
            createdAt: true,
          },
          where: {
            eventTypeId,
            status: BookingStatus.ACCEPTED,
            attendees: {
              some: {
                noShow: false,
              },
            },
            OR: [
              {
                noShowHost: false,
              },
              {
                noShowHost: null,
              },
            ],
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 1,
        },
      },
    });
  }

  async findByIdWithCredentialsAndCalendar({ userId }: { userId: number }) {
    return this.prismaClient.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        email: true,
        name: true,
        timeZone: true,
        locale: true,
        timeFormat: true,
        metadata: true,
        credentials: {
          select: credentialForCalendarServiceSelect,
        },
        destinationCalendar: true,
      },
    });
  }

  async findForPasswordReset({ id }: { id: number }) {
    return this.prismaClient.user.findUnique({
      where: { id },
      select: {
        email: true,
        name: true,
        locale: true,
      },
    });
  }

  /**
   * Finds a user by ID returning only their username
   * @param userId - The user ID
   * @returns User with username or null
   */
  async findByIdWithUsername(userId: number): Promise<{ username: string | null } | null> {
    return this.prismaClient.user.findUnique({
      where: { id: userId },
      select: { username: true },
    });
  }

  async findManyByIdsWithCredentialsAndSelectedCalendars({ userIds }: { userIds: number[] }) {
    const users = await this.prismaClient.user.findMany({
      where: {
        id: {
          in: userIds,
        },
      },
      select: {
        ...prismaUserSelect, // Use the proper userSelect from @calcom/prisma/selects/user which includes schedules
        credentials: {
          select: credentialForCalendarServiceSelect,
        },
        selectedCalendars: {
          select: {
            eventTypeId: true,
          },
        },
      },
    });
    return users.map(withSelectedCalendars);
  }

  async findByIdWithSelectedCalendars({ userId }: { userId: number }) {
    return this.prismaClient.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        selectedCalendars: true,
        destinationCalendar: true,
      },
    });
  }

  async lockByEmail({ email }: { email: string }) {
    await this.prismaClient.user.updateMany({
      where: { email },
      data: { locked: true },
    });
  }

  async unlockByEmail({
    email,
  }: {
    email: string;
  }): Promise<{ email: string; username: string | null } | null> {
    const user = await this.prismaClient.user.findFirst({
      where: { email, locked: true },
      select: { id: true, email: true, username: true },
    });

    if (!user) return null;

    await this.prismaClient.user.update({
      where: { id: user.id },
      data: { locked: false },
    });

    return { email: user.email, username: user.username };
  }
}
