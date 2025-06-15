import { FrequencyValue, Status } from '@prisma/client';
import { z } from 'zod';

import { address } from './address';

export const unitSchema = z.object({
  shortName: z.string().max(40),
  fullName: z.string().max(60),
  price: z.number().min(0),
  duration: z.number().max(480),
  stripePriceId: z.string().nullish()
});

export const orderedVisitPart = z.object({
  employeeId: z.number().int().optional(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  cost: z.number().min(0).optional()
});

export const basicService = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  unit: unitSchema.nullish(),
  minNumberOfUnitsIfPrimary: z.number().int().min(0).nullish(),
  minCostIfPrimary: z.number().int().min(0).nullish(),
  // detergentsCost: z.number().int().min(0).nullish(),
  stripeProductId: z.string().nullish()
});

// TODO: divide into main service and extra service
export const orderedServiceSchema = basicService.extend({
  isMainServiceForReservation: z.boolean(),
  visitParts: z.array(orderedVisitPart),
  unit: unitSchema.nullish()
});

export const paymentSchema = z.object({
  id: z.number().int(),
  visitId: z.number().int(),
  amount: z.number().min(0),
  status: z.enum(['NOT_PAID', 'PAID'])
});

export const createdVisitPartSchema = z.object({
  id: z.number().int(),
  employeeId: z.number().int(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  cost: z.number().min(0),
  status: z.nativeEnum(Status),
  service: basicService
});

export const createdVisitSchema = z.object({
  id: z.number().int(),
  // detergentsCost: z.number().min(0),
  canDateBeChanged: z.boolean(),
  reservationId: z.number().int(),
  paymentId: z.number().int().nullable(),
  payment: paymentSchema,
  visitParts: z.array(createdVisitPartSchema),
  address: address.optional()
});

export const createdReservationSchema = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  frequency: z.nativeEnum(FrequencyValue),
  bookerId: z.number().int(),
  addressId: z.number().int(),
  bookerFirstName: z.string().max(50),
  bookerLastName: z.string().max(50),
  extraInfo: z.string().max(500).nullish(),
  visits: z.array(createdVisitSchema),
  services: z.array(
    z
      .object({
        isMainServiceForReservation: z.boolean(),
        reservationId: z.number().int()
      })
      .merge(basicService)
  ),
  address: address.optional()
});

export type CreatedVisitPart = z.infer<typeof createdVisitPartSchema>;
export type CreatedVisit = z.infer<typeof createdVisitSchema>;
export type CreatedReservation = z.infer<typeof createdReservationSchema>;

export const createCheckoutSessionSchema = z.object({
  visits: createdVisitSchema.array()
});

export type CreateCheckoutSessionData = z.infer<
  typeof createCheckoutSessionSchema
>;

export const updateStripeServicesForNewGatewayConfigSchema = z.object({
  stripeSecretKey: z.string().max(1000)
});

export type UpdateStripeServicesForNewGatewayConfigData = z.infer<
  typeof updateStripeServicesForNewGatewayConfigSchema
>;
