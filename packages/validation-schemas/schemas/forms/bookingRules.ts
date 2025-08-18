import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { timeSchema } from "../common";

export const changeBookingRulesSchema = z.object({
  availableSlotOffset: z
    .number({ coerce: true })
    .int()
    .min(0, { message: "Available slot offset must be at least 0" })
    .max(120, { message: "Available slot offset must be at most 120" }),
  workingFrom: timeSchema,
  workingTo: timeSchema,
  hoursWithoutFreeCancellation: z
    .number({ coerce: true })
    .int()
    .min(1, { message: "Hours without free cancellation must be at least 1" })
    .max(120, {
      message: "Hours without free cancellation must be at most 120",
    }),
  percentageToPayOnCancellation: z
    .number({ coerce: true })
    .int()
    .min(1)
    .max(100),
  addressRequired: z.boolean().default(false),
  maximumBookingDaysAhead: z
    .number({ coerce: true })
    .int()
    .min(1, { message: "Maximum booking days ahead must be at least 1" })
    .max(365, {
      message: "Maximum booking days ahead must be at most 365",
    }),
  freeWeekdays: z.array(
    z.object({
      value: z.number().min(0).max(6),
      label: z.string(),
    }),
  ),
  minGapBetweenVisits: z.number({ coerce: true }).int().min(0).max(120),
});

export type ChangeBookingRules = z.infer<typeof changeBookingRulesSchema>;

export const changeBookingRulesResolver = zodResolver(changeBookingRulesSchema);
