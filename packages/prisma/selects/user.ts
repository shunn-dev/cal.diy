import type { Prisma } from "../client";

export const availabilityUserSelect = {
  id: true,
  uuid: true,
  timeZone: true,
  email: true,
  bufferTime: true,
  username: true,
  timeFormat: true,
  availability: true,
  selectedCalendars: true,
  travelSchedules: true,
} satisfies Prisma.UserSelect;

export const baseUserSelect = {
  name: true,
  destinationCalendar: true,
  locale: true,
  theme: true,
  brandColor: true,
  darkBrandColor: true,
  ...availabilityUserSelect,
} satisfies Prisma.UserSelect;

export const userSelect = {
  name: true,
  destinationCalendar: true,
  locale: true,
  theme: true,
  brandColor: true,
  darkBrandColor: true,
  metadata: true,
  locked: true,
  ...availabilityUserSelect,
} satisfies Prisma.UserSelect;
