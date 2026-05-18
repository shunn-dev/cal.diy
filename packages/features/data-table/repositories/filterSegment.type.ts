import { z } from "zod";

import {
  ZActiveFilters,
  ZSortingState,
  ZColumnSizing,
  ZColumnVisibility,
} from "@calcom/features/data-table/lib/types";

export const ZListFilterSegmentsInputSchema = z.object({
  tableIdentifier: z.string(),
});

export type TListFilterSegmentsInputSchema = z.infer<typeof ZListFilterSegmentsInputSchema>;

export const ZDeleteFilterSegmentInputSchema = z.object({
  id: z.number().int().positive(),
});

export type TDeleteFilterSegmentInputSchema = z.infer<typeof ZDeleteFilterSegmentInputSchema>;

// Base schema for common fields
export const ZCreateFilterSegmentInputSchema = z.object({
  name: z.string().min(1),
  tableIdentifier: z.string().min(1),
  activeFilters: ZActiveFilters.optional(),
  sorting: ZSortingState.optional(),
  columnVisibility: ZColumnVisibility.optional(),
  columnSizing: ZColumnSizing.optional(),
  searchTerm: z.string().nullable().optional(),
  perPage: z.number().int().min(1),
});

export type TCreateFilterSegmentInputSchema = z.infer<typeof ZCreateFilterSegmentInputSchema>;

const ZSegmentIdentifier = z.discriminatedUnion("type", [
  z.object({ id: z.string(), type: z.literal("system") }),
  z.object({ id: z.number(), type: z.literal("user") }),
]);

export const ZSetFilterSegmentPreferenceInputSchema = z.object({
  tableIdentifier: z.string(),
  segmentId: ZSegmentIdentifier.nullable(),
});

export type TSetFilterSegmentPreferenceInputSchema = z.infer<typeof ZSetFilterSegmentPreferenceInputSchema>;

// Base schema for common fields that can be updated
export const ZUpdateFilterSegmentInputSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).optional(),
  tableIdentifier: z.string().min(1).optional(),
  activeFilters: ZActiveFilters.optional(),
  sorting: ZSortingState.optional(),
  columnVisibility: ZColumnVisibility.optional(),
  columnSizing: ZColumnSizing.optional(),
  searchTerm: z.string().nullable().optional(),
  perPage: z.number().int().min(1).optional(),
});

export type TUpdateFilterSegmentInputSchema = z.infer<typeof ZUpdateFilterSegmentInputSchema>;
