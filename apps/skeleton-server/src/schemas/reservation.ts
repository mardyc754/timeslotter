import { FrequencyValue, Status } from '@prisma/client';
import { z } from 'zod';

import { unitSchema } from './payment';
import { visitPartCreationData } from './visit';

const FrequencySchema = z.nativeEnum(FrequencyValue);

export const address = z
  .object({
    street: z.string().max(100),
    houseNumber: z.string().max(6),
    postCode: z.string().length(6)
  })
  .strict();

// schemas
export const contactDetails = z
  .object({
    firstName: z.string().max(50),
    lastName: z.string().max(50),
    phone: z.string().max(15),
    email: z.string().email()
  })
  .strict();

export const reservationServiceSchema = z
  .object({
    serviceId: z.number().int(),
    isMainServiceForReservation: z.boolean(),
    unit: unitSchema.nullish()
  })
  .strict();

// TODO: Add companyId to reservationCreationSchema
export const reservationCreationSchema = z
  .object({
    frequency: FrequencySchema,
    bookerEmail: z.string().email(),
    detergentsCost: z.number(),
    // detergentsCost: z.number().int().min(0),
    visitParts: z.array(visitPartCreationData),
    address: address,
    contactDetails,
    extraInfo: z.string().max(500).nullish(),
    services: z.array(reservationServiceSchema).refine(
      (val) => {
        return (
          val.filter((service) => service.isMainServiceForReservation)
            .length === 1
        );
      },
      { message: 'There must be exactly one main service for reservation' }
    )
  })
  .strict();

export const reservationConfirmationSchema = z.object({
  employeeId: z.number().int()
});

export const FrequencyChangeSchema = z.object({
  frequency: FrequencySchema
});

export const weekDaySchema = z
  .object({
    weekDay: z.number().min(0).max(6)
  })
  .merge(FrequencyChangeSchema);

export const StatusChangeSchema = z.object({
  status: z.nativeEnum(Status),
  employeeId: z.number().int()
});

// types
export type Address = z.infer<typeof address>;

export type ReservationService = z.infer<typeof reservationServiceSchema>;

export type ReservationCreationData = z.infer<typeof reservationCreationSchema>;

export type FrequencyChangeData = z.infer<typeof FrequencyChangeSchema>;

export type WeekDayChangeData = z.infer<typeof weekDaySchema>;

export type StatusChangeData = z.infer<typeof StatusChangeSchema>;

export type ReservationConfirmationData = z.infer<
  typeof reservationConfirmationSchema
>;
