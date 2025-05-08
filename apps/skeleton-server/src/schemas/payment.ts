import { z } from 'zod';

export const orderedVisitPart = z.object({
  employeeId: z.number().int().optional(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  cost: z.number().int().optional()
});

export const basicService = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  unit: z
    .object({
      shortName: z.string().max(40),
      fullName: z.string().max(60),
      price: z.number().int().min(0),
      duration: z.number().max(480),
      stripePriceId: z.string().nullish()
    })
    .nullish(),
  minNumberOfUnitsIfPrimary: z.number().int().min(0).nullish(),
  minCostIfPrimary: z.number().int().min(0).nullish(),
  detergentsCost: z.number().int().min(0).nullish(),
  stripeProductId: z.string().nullish()
});

// TODO: divide into main service and extra service
export const orderedServiceSchema = basicService.extend({
  isMainServiceForReservation: z.boolean(),
  visitParts: z.array(orderedVisitPart)
});

export const createCheckoutSessionSchema = orderedServiceSchema.array();

export type CreateCheckoutSessionData = z.infer<
  typeof createCheckoutSessionSchema
>;
