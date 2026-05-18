import { withSelectedCalendars } from "@calcom/features/users/repositories/UserRepository";
import logger from "@calcom/lib/logger";
import type { PrismaClient } from "@calcom/prisma";
import { availabilityUserSelect, userSelect as userSelectWithSelectedCalendars } from "@calcom/prisma";
import type { Prisma} from "@calcom/prisma/client";
import { credentialForCalendarServiceSelect } from "@calcom/prisma/selects/credential";
import { EventTypeMetaDataSchema } from "@calcom/prisma/zod-utils";
import type { Ensure } from "@calcom/types/utils";

const log = logger.getSubLogger({ prefix: ["repository/eventType"] });

const hashedLinkSelect = {
  select: {
    id: true,
    link: true,
    expiresAt: true,
    maxUsageCount: true,
    usageCount: true,
  },
};

type NotSupportedProps = "locations";
type IEventType = Ensure<
  Partial<
    Omit<Prisma.EventTypeCreateInput, NotSupportedProps>
  >,
  "title" | "slug" | "length" | "owner"
>;

export class EventTypeRepository {
  constructor(private prismaClient: PrismaClient) {}

  private generateCreateEventTypeData = (eventTypeCreateData: IEventType) => {
    const {
      bookingLimits,
      recurringEvent,
      metadata,
      bookingFields,
      durationLimits,
      ...rest
    } = eventTypeCreateData;

    return {
      ...rest,
      ...(metadata ? { metadata: metadata } : null),
      ...(bookingLimits
        ? {
            bookingLimits,
          }
        : null),
      ...(recurringEvent
        ? {
            recurringEvent,
          }
        : null),
      ...(bookingFields
        ? {
            bookingFields,
          }
        : null),
      ...(durationLimits
        ? {
            durationLimits,
          }
        : null),
    };
  };

  async create(data: IEventType) {
    return await this.prismaClient.eventType.create({
      data: this.generateCreateEventTypeData(data),
      include: {
        calVideoSettings: true,
      },
    });
  }

  async findAllByUserId({ userId }: { userId: number }) {
    return await this.prismaClient.eventType.findMany({
      where: {
        ownerUserId: userId,
      },
    });
  }

  async findTitleById({ id }: { id: number }) {
    return await this.prismaClient.eventType.findUnique({
      where: {
        id,
      },
      select: {
        title: true,
      },
    });
  }

  async findByIdAndOwner({ id, userId }: { id: number; userId: number }) {
    return await this.prismaClient.eventType.findUnique({
      where: {
        id,
        ownerUserId: userId,
      },
    });
  }

  async findById({ id, userId }: { id: number; userId: number }) {
    const userSelect = {
      name: true,
      avatarUrl: true,
      username: true,
      id: true,
      email: true,
      locale: true,
      timeZone: true,
    } satisfies Prisma.UserSelect;

    const CompleteEventTypeSelect = {
      id: true,
      title: true,
      slug: true,
      description: true,
      interfaceLanguage: true,
      length: true,
      offsetStart: true,
      hidden: true,
      locations: true,
      eventName: true,
      customInputs: true,
      periodType: true,
      metadata: true,
      periodDays: true,
      periodStartDate: true,
      periodEndDate: true,
      periodCountCalendarDays: true,
      lockTimeZoneToggleOnBookingPage: true,
      lockedTimeZone: true,
      requiresConfirmation: true,
      canSendCalVideoTranscriptionEmails: true,
      requiresConfirmationWillBlockSlot: true,
      requiresBookerEmailVerification: true,
      autoTranslateDescriptionEnabled: true,
      fieldTranslations: {
        select: {
          translatedText: true,
          targetLocale: true,
          field: true,
        },
      },
      recurringEvent: true,
      hideCalendarNotes: true,
      hideCalendarEventDetails: true,
      disableGuests: true,
      disableCancelling: true,
      disableRescheduling: true,
      minimumRescheduleNotice: true,
      allowReschedulingCancelledBookings: true,
      minimumBookingNotice: true,
      beforeEventBuffer: true,
      afterEventBuffer: true,
      slotInterval: true,
      hashedLink: hashedLinkSelect,
      eventTypeColor: true,
      bookingLimits: true,
      onlyShowFirstAvailableSlot: true,
      showOptimizedSlots: true,
      durationLimits: true,
      maxActiveBookingsPerBooker: true,
      maxActiveBookingPerBookerOfferReschedule: true,
      allowReschedulingPastBookings: true,
      hideOrganizerEmail: true,
      successRedirectUrl: true,
      forwardParamsSuccessRedirect: true,
      currency: true,
      bookingFields: true,
      useEventTypeDestinationCalendarEmail: true,
      customReplyToEmail: true,
      owner: {
        select: {
          id: true,
          timeZone: true,
        },
      },
      useBookerTimezone: true,
      ownerUserId: true,
      price: true,
      destinationCalendar: true,
      secondaryEmailId: true,
      maxLeadThreshold: true,
      useEventLevelSelectedCalendars: true,
      calVideoSettings: {
        select: {
          disableRecordingForGuests: true,
          disableRecordingForOrganizer: true,
          enableAutomaticTranscription: true,
          enableAutomaticRecordingForOrganizer: true,
          disableTranscriptionForGuests: true,
          disableTranscriptionForOrganizer: true,
          redirectUrlOnExit: true,
          requireEmailForGuests: true,
        },
      },
    } satisfies Prisma.EventTypeSelect;


    return await this.prismaClient.eventType.findFirst({
      where: {
        AND: [
          {
            OR: [
              {
                users: {
                  some: {
                    id: userId,
                  },
                },
              },
              {
                userId: userId,
              },
            ],
          },
          {
            id,
          },
        ],
      },
      select: CompleteEventTypeSelect,
    });
  }

  async findByIdMinimal({ id }: { id: number }) {
    return await this.prismaClient.eventType.findUnique({
      where: {
        id,
      },
    });
  }

  async findFirstEventTypeId({ slug, userId }: { slug: string; userId?: number }) {
    if (userId) {
      return this.prismaClient.eventType.findUnique({
        where: {
          ownerUserId_slug: {
            ownerUserId: userId,
            slug,
          },
        },
        select: {
          id: true,
        },
      });
    }

    // Fallback to findFirst if neither is provided (shouldn't happen in practice)
    return this.prismaClient.eventType.findFirst({
      where: {
        slug,
      },
      select: {
        id: true,
      },
    });
  }

  async findForSlots({ id }: { id: number }) {
    const eventType = await this.prismaClient.eventType.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        owner: {
          select: {
            locked: true,
            credentials: { select: credentialForCalendarServiceSelect },
            ...availabilityUserSelect,
          }
        },
        slug: true,
        minimumBookingNotice: true,
        length: true,
        offsetStart: true,
        slotInterval: true,
        beforeEventBuffer: true,
        afterEventBuffer: true,
        bookingLimits: true,
        durationLimits: true,
        periodType: true,
        periodStartDate: true,
        periodEndDate: true,
        onlyShowFirstAvailableSlot: true,
        allowReschedulingPastBookings: true,
        hideOrganizerEmail: true,
        showOptimizedSlots: true,
        periodCountCalendarDays: true,
        periodDays: true,
        metadata: true,
        maxLeadThreshold: true,
        useEventLevelSelectedCalendars: true,
        useBookerTimezone: true,
      },
    });

    if (!eventType) {
      return eventType;
    }

    return {
      ...eventType,
      owner: withSelectedCalendars(eventType.owner),
      metadata: EventTypeMetaDataSchema.parse(eventType.metadata),
    };
  }

  async findByIdForUserAvailability({ id }: { id: number }) {
    const eventType = await this.prismaClient.eventType.findUnique({
      where: { id },
      select: {
        id: true,
        bookingLimits: true,
        useEventLevelSelectedCalendars: true,
        durationLimits: true,
        length: true,
        metadata: true,
        owner: {
          select: {
            availability: true,
            },
          },
      },
    });
    if (!eventType) {
      return eventType;
    }
    return {
      ...eventType,
      metadata: EventTypeMetaDataSchema.parse(eventType.metadata),
    };
  }

  async getFirstEventTypeByUserId({ userId }: { userId: number }) {
    return await this.prismaClient.eventType.findFirst({
      where: {
        ownerUserId: userId,
      },
      select: {
        id: true,
      },
    });
  }

  async findManyWithPagination(params: {
    where: Prisma.EventTypeWhereInput;
    skip: number;
    take: number;
    orderBy?: Prisma.EventTypeOrderByWithRelationInput;
  }) {
    const [eventTypes, total] = await Promise.all([
      this.prismaClient.eventType.findMany({
        where: params.where,
        skip: params.skip,
        take: params.take,
        orderBy: params.orderBy,
      }),
      this.prismaClient.eventType.count({ where: params.where }),
    ]);

    return { eventTypes, total };
  }

  /**
   * List child event types for a given parent.
   * Supports search, user exclusion, cursor pagination.
   */
  async listChildEventTypes({
    parentEventTypeId,
    excludeUserId,
    searchTerm,
    limit,
    cursor,
  }: {
    parentEventTypeId: number;
    excludeUserId?: number | null;
    searchTerm?: string | null;
    limit: number;
    cursor?: number | null;
  }) {
    // Build where clause explicitly to avoid type issues with conditional spreads
    const eventTypeWhere = {
      parentId: parentEventTypeId,
      ...(excludeUserId ? { userId: { not: excludeUserId } } : {}),
      ...(searchTerm
        ? {
            owner: {
              OR: [
                { name: { contains: searchTerm, mode: "insensitive" as const } },
                { email: { contains: searchTerm, mode: "insensitive" as const } },
              ],
            },
          }
        : {}),
    };

    // Extract query to preserve type inference
    const rowsQuery = this.prismaClient.eventType.findMany({
      where: eventTypeWhere,
      select: {
        id: true,
        ownerUserId: true,
        owner: {
          select: {
            ...userSelectWithSelectedCalendars,
            credentials: {
              select: credentialForCalendarServiceSelect,
            },
          },
        },
      },
      take: limit + 1, // over-fetch for nextCursor
      ...(cursor && { skip: 1, cursor: { id: cursor } }),
      orderBy: { id: "asc" }, // deterministic pagination
    });

    const [totalCount, rows] = await Promise.all([
      this.prismaClient.eventType.count({ where: eventTypeWhere }),
      rowsQuery,
    ]);

    const hasMore = rows.length > limit;
    const items = hasMore ? rows.slice(0, limit) : rows;

    return {
      totalCount,
      items,
      hasMore,
      nextCursor: hasMore ? items[items.length - 1].id : null,
    };
  }

  async getEventTypeList({
    userId,
  }: {
    userId: number;
  }) {
    const eventTypeResult = await this.prismaClient.eventType.findMany({
      select: {
        id: true,
        slug: true,
        title: true,
        ownerUserId: true,
      },
      where: {
        ownerUserId: userId,
      },
    });

    return eventTypeResult;
  }
}
