import { type SetNonNullable } from "type-fest";
import { z } from "zod";

import { Frequency } from "../../types/enums";

import { decimalToFloat } from "../common";

export const basicService = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  unit: z
    .object({
      shortName: z.string().max(40),
      fullName: z.string().max(60),
      price: z.string().transform((val) => parseFloat(val.replace(",", "."))),
      duration: z.number().max(480),
      stripePriceId: z.string().nullable(),
    })
    .nullish(),
  minNumberOfUnitsIfPrimary: z.number().int().min(0).nullish(),
  minCostIfPrimary: decimalToFloat.nullish(),
  stripeProductId: z.string().nullable(),
  isPrimary: z.boolean(),
});

export const primaryBasicService = basicService.extend({
  isPrimary: z.literal(true),
});

export const secondaryBasicService = basicService.extend({
  isPrimary: z.literal(false),
});

export const serviceExtraRequirementSchema = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  description: z.string().max(500).nullable(),
  price: decimalToFloat.nullable(),
  stripePriceId: z.string().nullable(),
  stripeProductId: z.string().nullable(),
});

export const service = basicService.extend({
  frequencies: z
    .array(z.object({ value: z.nativeEnum(Frequency), name: z.string() }))
    .optional(),
  isPrimary: z.boolean(),
  secondaryServices: z.array(basicService).optional(),
  primaryServices: z.array(basicService).optional(),
  serviceExtraRequirements: z.array(serviceExtraRequirementSchema),
});

export const primaryService = service.extend({
  isPrimary: z.literal(true),
});

export const services = z.array(service);

export const orderedVisitPart = z.object({
  employeeId: z.number().int().optional(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  cost: z.number().int().optional(),
});

// TODO: divide into main service and extra service
export const orderedServiceSchema = basicService.extend({
  isMainServiceForReservation: z.boolean(),
  visitParts: z.array(orderedVisitPart),
});

export const serviceForVisitPart = z
  .object({
    isMainServiceForReservation: z.boolean(),
    reservationId: z.number().int(),
  })
  .merge(basicService);

export const primaryServices = z.array(primaryBasicService);

export const timeInterval = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

export const serviceWithBusyHours = basicService.extend({
  busyHours: z.array(timeInterval),
});

export type Service = z.infer<typeof service>;

export type ServiceWithUnit = SetNonNullable<BasicServiceData, "unit">;

export type BasicServiceData = z.infer<typeof basicService>;

export type PrimaryService = z.infer<typeof primaryService>;

export type OrderedService = z.infer<typeof orderedServiceSchema>;

export type OrderedVisitPart = z.infer<typeof orderedVisitPart>;

export type ServiceForVisitPart = z.infer<typeof serviceForVisitPart>;

export type TimeInterval = z.infer<typeof timeInterval>;

export type ServiceWithBusyHours = z.infer<typeof serviceWithBusyHours>;

export type ServiceExtraRequirement = z.infer<
  typeof serviceExtraRequirementSchema
>;
