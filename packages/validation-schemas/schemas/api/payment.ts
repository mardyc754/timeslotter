import { z } from "zod";

import { addressSchema } from "./address";
import { Frequency, ReservationStatus } from "../../types/enums";
import { visitExtraRequirementSchema } from "./reservation";

export const createCheckoutSessionResponseSchema = z.object({
  clientSecret: z.string().nullable(),
});

export type CreateCheckoutSessionResponse = z.infer<
  typeof createCheckoutSessionResponseSchema
>;

export const sessionStatusSchema = z.object({
  status: z.enum(["complete", "processing", "requires_payment_method"]),
  paymentStatus: z.enum(["no_payment_required", "paid", "unpaid"]),
  customer_email: z.string().email(),
});

export type SessionStatusResponse = z.infer<typeof sessionStatusSchema>;

export const publishableKeySchema = z.object({
  publishableKey: z.string().nullable(),
});

export const paymentSchema = z.object({
  id: z.number().int(),
  visitId: z.number().int(),
  amount: z.number().min(0),
  status: z.enum(["NOT_PAID", "PAID"]),
  servicePayments: z.array(
    z.object({
      id: z.number().int(),
      stripePriceId: z.string().nullable(),
      stripeProductId: z.string().nullable(),
      serviceId: z.number().int(),
    }),
  ),
  serviceExtraRequirementPayments: z.array(
    z.object({
      id: z.number().int(),
      stripePriceId: z.string().nullable(),
      stripeProductId: z.string().nullable(),
      serviceExtraRequirementId: z.number().int(),
    }),
  ),
});

// SKELETON-SERVER
export const unitSchema = z.object({
  shortName: z.string().max(40),
  fullName: z.string().max(60),
  price: z.number().min(0),
  duration: z.number().max(480),
});

export const orderedVisitPart = z.object({
  employeeId: z.number().int().optional(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  cost: z.number().min(0).optional(),
});

export const orderedBasicService = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  unit: unitSchema.nullish(),
  minNumberOfUnitsIfPrimary: z.number().int().min(0).nullish(),
  minCostIfPrimary: z.number().int().min(0).nullish(),
});

export const createdVisitPartSchema = z.object({
  id: z.number().int(),
  employeeId: z.number().int(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  cost: z.number().min(0),
  status: z.nativeEnum(ReservationStatus),
  service: orderedBasicService,
});

export const createdVisitSchema = z.object({
  id: z.number().int(),
  canDateBeChanged: z.boolean(),
  reservationId: z.number().int(),
  paymentId: z.number().int().nullable(),
  payment: paymentSchema,
  visitParts: z.array(createdVisitPartSchema),
  address: addressSchema.nullish(),
  visitExtraRequirements: z.array(
    visitExtraRequirementSchema.extend({
      price: z.number().nullable(),
    }),
  ),
});

export const createdReservationSchema = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  frequency: z.nativeEnum(Frequency),
  bookerId: z.number().int(),
  addressId: z.number().int().nullable(),
  bookerFirstName: z.string().max(50),
  bookerLastName: z.string().max(50),
  extraInfo: z.string().max(500).nullish(),
  visits: z.array(createdVisitSchema),
  services: z.array(
    z
      .object({
        isMainServiceForReservation: z.boolean(),
        reservationId: z.number().int(),
      })
      .merge(orderedBasicService),
  ),
  address: addressSchema.nullish(),
});

export type CreatedVisitPart = z.infer<typeof createdVisitPartSchema>;
export type CreatedVisit = z.infer<typeof createdVisitSchema>;
export type CreatedReservation = z.infer<typeof createdReservationSchema>;

export const createCheckoutSessionSchema = z.object({
  visits: createdVisitSchema.array(),
  stripeCouponId: z.string().max(100).nullable(),
});

export type CreateCheckoutSessionData = z.infer<
  typeof createCheckoutSessionSchema
>;

export const updateStripeServicesForNewGatewayConfigSchema = z.object({
  stripeSecretKey: z.string().max(1000),
});

export type UpdateStripeServicesForNewGatewayConfigData = z.infer<
  typeof updateStripeServicesForNewGatewayConfigSchema
>;
