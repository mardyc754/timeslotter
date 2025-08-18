import { z } from "zod";

import { ReservationStatus } from "../../types/enums";

import { basicService } from "./services";

export const employeeSchema = z.object({
  id: z.number().int(),
  firstName: z.string().max(50),
  lastName: z.string().max(50),
  phone: z.string().max(15).nullish(),
  email: z.string().email().max(100),
});

export const adminSchema = z.object({
  id: z.number().int(),
  firstName: z.string().max(50),
  lastName: z.string().max(50),
  phone: z.string().max(15).nullish(),
  email: z.string().email().max(100),
});

export const employeeWithStatusSchema = z.object({
  employee: employeeSchema,
  status: z.nativeEnum(ReservationStatus),
});

export const employeeWithServicesSchema = employeeSchema.extend({
  services: z.array(basicService),
});

export const employeeRatingSchema = z.object({
  avg: z.number().min(0).max(5),
  count: z.number().int().min(0),
});

export const employeeWithRatingSchema = employeeSchema.extend({
  employeeRating: employeeRatingSchema,
});

export const employeeWithServicesAndRatingSchema =
  employeeWithServicesSchema.extend({
    employeeRating: employeeRatingSchema,
  });

export const rateEmployeeSchema = z.object({
  rating: z.number().min(0).max(5),
  clientId: z.number().int(),
});

export type Employee = z.infer<typeof employeeSchema>;

export type Admin = z.infer<typeof adminSchema>;

export type EmployeeWithStatus = z.infer<typeof employeeWithStatusSchema>;

export type EmployeeWithServices = z.infer<typeof employeeWithServicesSchema>;

export type EmployeeRating = z.infer<typeof employeeRatingSchema>;

export type EmployeeWithServicesAndRating = z.infer<
  typeof employeeWithServicesAndRatingSchema
>;

export type RateEmployeeData = z.infer<typeof rateEmployeeSchema>;

export type EmployeeWithRating = z.infer<typeof employeeWithRatingSchema>;
