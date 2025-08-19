import { z } from "zod";

import { Frequency, PaymentStatus, ReservationStatus } from "../../types/enums";

import { decimalToFloat } from "../common";
import { addressSchema } from "../api/address";
import { employeeSchema } from "./employee";
import { basicService, serviceForVisitPart } from "./services";
import { frequencySchema } from "./frequency";

export const visitPartSchema = z.object({
  id: z.number().int(),
  employeeId: z.number().int(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  cost: decimalToFloat,
  status: z.nativeEnum(ReservationStatus),
});

export type VisitPart = z.infer<typeof visitPartSchema>;

export const visitPartWithEmployeeSchema = visitPartSchema.extend({
  employee: employeeSchema,
});

export const visitPartWithVisitData = visitPartWithEmployeeSchema;

export type VisitPartWithVisitData = z.infer<typeof visitPartWithVisitData>;

export type VisitPartWithEmployees = z.infer<
  typeof visitPartWithEmployeeSchema
>;

export const servicePaymentSchema = z.object({
  id: z.number().int(),
  stripePriceId: z.string().nullable(),
  stripeProductId: z.string().nullable(),
  serviceId: z.number().int(),
});

export type StripeServicePayment = z.infer<typeof servicePaymentSchema>;

export const serviceExtraRequirementPaymentSchema = z.object({
  id: z.number().int(),
  stripePriceId: z.string().nullable(),
  stripeProductId: z.string().nullable(),
  serviceExtraRequirementId: z.number().int(),
});

export type StripeServiceExtraRequirement = z.infer<
  typeof serviceExtraRequirementPaymentSchema
>;

export const paymentSchema = z.object({
  id: z.number().int(),
  visitId: z.number().int(),
  amount: decimalToFloat,
  status: z.nativeEnum(PaymentStatus),
  servicePayments: z.array(servicePaymentSchema),
  serviceExtraRequirementPayments: z.array(
    serviceExtraRequirementPaymentSchema,
  ),
});

export const visitSchema = z.object({
  id: z.number().int(),
  canDateBeChanged: z.boolean(),
  reservationId: z.number().int(),
  visitParts: z.array(visitPartSchema),
  paymentId: z.number().int().nullable(),
  payment: paymentSchema,
});

export const visitExtraRequirementSchema = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  price: decimalToFloat.nullable(),
  visitId: z.number().int(),
});

export const visitSchemaWithEmployees = visitSchema.extend({
  visitParts: z.array(visitPartWithEmployeeSchema),
  visitExtraRequirements: z.array(visitExtraRequirementSchema),
  payment: paymentSchema,
});

export type VisitExtraRequirement = z.infer<typeof visitExtraRequirementSchema>;

export const reservationSchema = z.object({
  id: z.number().int(),
  name: z.string().max(100),
  bookerId: z.number().int(),
  addressId: z.number().int().nullable(),
  bookerFirstName: z.string().max(50),
  bookerLastName: z.string().max(50),
  extraInfo: z.string().max(500).nullish(),
  frequencyDiscount: z.number().min(0).max(100).nullable(),
  stripeCouponId: z.string().max(100).nullable(),
});

export const employeeReservationsSchema = reservationSchema.extend({
  frequency: frequencySchema,
  visits: z.array(visitSchema),
  services: z.array(serviceForVisitPart),
});

export const reservationWithVisitsSchema = reservationSchema.extend({
  frequency: frequencySchema,
  visits: z.array(visitSchema),
  services: z.array(serviceForVisitPart),
  address: addressSchema.nullish(),
});

export const reservationWithExtendedVisitsSchema =
  reservationWithVisitsSchema.extend({
    visits: z.array(
      visitSchemaWithEmployees.extend({
        visitExtraRequirements: z.array(visitExtraRequirementSchema),
      }),
    ),
    services: z.array(serviceForVisitPart),
  });

export const visitWithReservationSchema = visitSchemaWithEmployees.extend({
  reservation: employeeReservationsSchema,
});

export const visitWithStatusAndReservationSchema = z.object({
  visit: visitWithReservationSchema,
  status: z.nativeEnum(ReservationStatus),
});

export const visitPartWithService = visitPartSchema.extend({
  service: basicService,
});

export const visitPartWithServiceAndReservation = visitPartWithService.extend({
  reservation: reservationSchema.extend({
    address: addressSchema.nullish(),
    frequency: frequencySchema,
  }),
});

export const employeeWithVisitsSchema = employeeSchema.extend({
  visitParts: z.array(visitPartWithServiceAndReservation),
});

export type VisitPartWithService = z.infer<typeof visitPartWithService>;

export type VisitPartWithServiceAndReservation = z.infer<
  typeof visitPartWithServiceAndReservation
>;

export type Reservation = z.infer<typeof reservationSchema>;

export type ReservationWithVisits = z.infer<typeof reservationWithVisitsSchema>;

export type EmployeeReservation = z.infer<typeof employeeReservationsSchema>;

export type ReservationWithExtendedVisits = z.infer<
  typeof reservationWithExtendedVisitsSchema
>;

export type Visit = z.infer<typeof visitSchema>;

export type VisitWithEmployees = z.infer<typeof visitSchemaWithEmployees>;

export type VisitWithReservation = z.infer<typeof visitWithReservationSchema>;

export type VisitWithStatusAndReservation = z.infer<
  typeof visitWithStatusAndReservationSchema
>;

export type EmployeeWithVisits = z.infer<typeof employeeWithVisitsSchema>;

export type Payment = z.infer<typeof paymentSchema>;

// created reservation schemas
export const createdVisitPartSchema = visitPartSchema.extend({
  service: basicService,
});

export const createdVisitSchema = visitSchema.extend({
  visitParts: z.array(createdVisitPartSchema),
  visitExtraRequirements: z.array(visitExtraRequirementSchema),
  payment: paymentSchema,
  address: addressSchema.nullish(),
});

export const createdReservationSchema = reservationSchema.extend({
  visits: z.array(createdVisitSchema),
  services: z.array(serviceForVisitPart),
  address: addressSchema.nullish(),
});

export type CreatedVisitPart = z.infer<typeof createdVisitPartSchema>;
export type CreatedVisit = z.infer<typeof createdVisitSchema>;
export type CreatedReservation = z.infer<typeof createdReservationSchema>;
