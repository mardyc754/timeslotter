import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Frequency } from "../../types/enums";

import {
  basicService,
  serviceExtraRequirementSchema,
} from "@timeslotter/validation-schemas/api/services";
import { ISOString, price } from "@timeslotter/validation-schemas/common";

import { employeeSchema } from "../api/employee";
import { addressSchema } from "../api/address";
import { unitSchema } from "../api/payment";

// CLEANING DETAILS PAGE
export const orderServiceSubmitDataSchema = z.object({
  numberOfUnits: z
    .number()
    .int()
    .max(500, { message: "Must be less than 500" })
    .min(1, { message: `Must be atleast 1` }),
  frequency: z.nativeEnum(Frequency, {
    required_error: "Frequency is required",
    invalid_type_error: "Frequency is required",
  }),
  startDate: z.date({
    required_error: "Select a date",
    invalid_type_error: "Select a date",
  }),
  hourDate: z.date({
    required_error: "Select an hour",
    invalid_type_error: "Select an hour",
  }),
  // detergentsCost: z.number().min(0).optional(),
  extraServices: z.array(z.number().int().or(z.undefined())).optional(),
  totalCost: z.number().min(0),
  serviceExtraRequirements: z.array(serviceExtraRequirementSchema),
});

export function createOrderServiceSubmitDataSchema(
  minNumberOfUnits?: number | null,
  minCost?: number | null,
) {
  const minUnits = minNumberOfUnits ?? 0;

  const schema = orderServiceSubmitDataSchema.extend({
    numberOfUnits: z.coerce
      .number()
      .int()
      .max(500, { message: "Must be less than 500" })
      .min(minUnits, {
        message: `Must be atleast ${minUnits}`,
      }),
    totalCost: z.number().min(minCost ?? 0, {
      message: `Total cost must be greater than ${minCost}`,
    }),
    serviceExtraRequirements: z.array(z.undefined().or(z.boolean())),
  });

  if (!minNumberOfUnits) {
    return schema.omit({ numberOfUnits: true });
  }

  if (!minCost) {
    return schema.omit({ totalCost: true });
  }

  return schema;
}

export const orderServiceInputDataSchema = orderServiceSubmitDataSchema.extend({
  frequency: z.nativeEnum(Frequency).nullable(),
  startDate: z.date().nullable(),
  hourDate: z.date().nullable(),
});

export type OrderServiceSubmitData = z.infer<
  typeof orderServiceSubmitDataSchema
>;

export type OrderServiceInputData = z.infer<typeof orderServiceInputDataSchema>;

export function serviceDetailsResolver(
  minNumberOfUnits?: number | null,
  minTotalCost?: number | null,
) {
  return zodResolver(
    createOrderServiceSubmitDataSchema(minNumberOfUnits, minTotalCost),
  );
}

export const timeslot = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

export type Timeslot = z.infer<typeof timeslot>;

export const employeeAvailabilityData = employeeSchema.extend({
  workingHours: z.array(timeslot),
  numberOfWorkingHours: z.number(),
  services: z.array(z.number().int()),
});

export type EmployeeAvailabilityData = z.infer<typeof employeeAvailabilityData>;

export const busyHoursData = z.object({
  employees: z.array(employeeAvailabilityData),
  busyHours: z.array(timeslot),
});

export type BusyHoursData = z.infer<typeof busyHoursData>;

// CONTACT DETAILS PAGE
export const contactDetails = z.object({
  firstName: z
    .string()
    .min(1, { message: "First name is required" })
    .max(50, { message: "First name must have at most 50 characters" }),
  lastName: z
    .string()
    .min(1, { message: "Last name is required" })
    .max(50, { message: "Last name must have at most 50 characters" }),
  phone: z
    .string()
    .min(1, { message: "Phone number is required" })
    .max(15, { message: "Phone number must have at most 15 characters" }),
  email: z.string().email(),
});

export const extraInfoDataSchema = z.object({
  extraInfo: z
    .string()
    .max(500, { message: "Extra info must have at most 500 characters" })
    .nullable(),
});

export const contactDetailsFormSchema = contactDetails
  .merge(extraInfoDataSchema)
  .extend({
    address: addressSchema.omit({ id: true, city: true }).nullable(),
  });

export type ContactDetails = z.infer<typeof contactDetails>;

export type ContactDetailsFormData = z.infer<typeof contactDetailsFormSchema>;

export const contactDetailsResolver = zodResolver(contactDetailsFormSchema);

// SUMMARY PAGE
export const visitCreationDataSchema = z.object({
  endDate: ISOString,
  startDate: ISOString,
  cost: z.number(),
  employeeIds: z.array(z.number().int()),
});

export const orderedServiceSchema = basicService.extend({
  defaultPriceId: z.number().int().nullable(),
  isMainServiceForReservation: z.boolean(),
  numberOfUnits: z.number().int().max(500).min(1),
});

export const reservationCreationSchema = z
  .object({
    frequency: z.nativeEnum(Frequency),
    bookerEmail: z.string().email(),
    visitParts: z.array(
      z.object({
        employeeId: z.number().int(),
        serviceId: z.number().int(),
        numberOfUnits: z.number().int(),
        startDate: z.string().datetime(),
        endDate: z.string().datetime(),
        cost: z.number().min(0),
      }),
    ),
    address: addressSchema
      .omit({ id: true, city: true })
      .or(z.number().int())
      .nullable(),
    contactDetails: contactDetails,
    serviceExtraRequirements: z.array(serviceExtraRequirementSchema),
    services: z
      .array(
        orderedServiceSchema
          .pick({
            defaultPriceId: true,
            id: true,
            isMainServiceForReservation: true,
            unit: true,
          })
          .transform((val) => ({
            serviceId: val.id,
            isMainServiceForReservation: val.isMainServiceForReservation,
            unit: val.unit,
          })),
      )
      .refine(
        (arr) =>
          arr.filter((service) => service.isMainServiceForReservation)
            .length === 1,
      ),
  })
  .merge(extraInfoDataSchema);

export type ReservationCreationData = z.infer<typeof reservationCreationSchema>;

export const reservationConfirmationSchema = z.object({
  employeeId: z.number().int(),
});

export type ReservationConfirmationData = z.infer<
  typeof reservationConfirmationSchema
>;

const FrequencySchema = z.nativeEnum(Frequency);

export const reservationServiceSchema = z
  .object({
    defaultPriceId: z.number().int().nullable(),
    serviceId: z.number().int(),
    isMainServiceForReservation: z.boolean(),
    unit: unitSchema.nullish(),
  })
  .strict();

export const backendReservationCreationSchema = z
  .object({
    frequency: FrequencySchema,
    bookerEmail: z.string().email(),
    // detergentsCost: z.number(),
    // detergentsCost: z.number().int().min(0),
    visitParts: z.array(
      z.object({
        employeeId: z.number().int(),
        serviceId: z.number().int(),
        numberOfUnits: z.number().int(),
        startDate: z.string().datetime(),
        endDate: z.string().datetime(),
        cost: z.number(),
      }),
    ),
    serviceExtraRequirements: z.array(
      serviceExtraRequirementSchema.extend({
        price: z.number().nullable(),
      }),
    ),
    address: addressSchema.omit({ id: true, city: true }).nullable(),
    contactDetails,
    extraInfo: z.string().max(500).nullish(),
    services: z.array(reservationServiceSchema).refine(
      (val) => {
        return (
          val.filter((service) => service.isMainServiceForReservation)
            .length === 1
        );
      },
      { message: "There must be exactly one main service for reservation" },
    ),
  })
  .strict();

export type BackendReservationCreationData = z.infer<
  typeof backendReservationCreationSchema
>;

export type ReservationService = z.infer<typeof reservationServiceSchema>;
