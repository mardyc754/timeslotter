import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { basicError, stringifiedBoolean } from "../common";
import { loginDataValidator } from "./auth";
import { Frequency, ReoccurrenceType } from "../../types/enums";

const primarySecondaryServiceChangeSchema = z.object({
  primaryServices: z
    .array(
      z.object({
        value: z.number().int(),
        label: z.string(),
      }),
    )
    .default(() => []),
  secondaryServices: z
    .array(
      z.object({
        value: z.number().int(),
        label: z.string(),
      }),
    )
    .default(() => []),
});

export const createEmployeeSchema = z
  .object({
    firstName: z
      .string()
      .min(1, { message: "First name is required" })
      .max(50, { message: "First name is too long" }),
    lastName: z
      .string()
      .min(1, { message: "Last name is required" })
      .max(50, { message: "Last name is too long" }),
    phone: z
      .string()
      .min(9, { message: "Phone number must have at least 9 digits" })
      .max(15, { message: "Phone number is too long" })
      .nullish(),
    services: primarySecondaryServiceChangeSchema.refine(
      (data) =>
        data.primaryServices.length > 0 || data.secondaryServices.length > 0,
      {
        message: "At least one service must be selected",
      },
    ),
  })
  .merge(loginDataValidator)
  .extend({
    confirmPassword: z
      .string()
      .min(8, { message: "Password must have at least 8 characters" })
      .max(32, { message: "Password is too long" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type CreateEmployeeData = z.infer<typeof createEmployeeSchema>;

export const createEmployeeResolver = zodResolver(createEmployeeSchema);

export const backendCreateEmployeeSchema = z
  .object({
    firstName: z
      .string()
      .min(1, { message: "First name is required" })
      .max(50, { message: "First name is too long" }),
    lastName: z
      .string()
      .min(1, { message: "Last name is required" })
      .max(50, { message: "Last name is too long" }),
    email: z.string().email(),
    password: z
      .string()
      .min(8, { message: "Password must be atleast 8 characters" })
      .max(32, { message: "Password is too long" }),
    confirmPassword: z
      .string()
      .min(8, { message: "Password must be atleast 8 characters" })
      .max(32, { message: "Password is too long" }),
    phone: z
      .string()
      .min(9, { message: "Phone number must have at least 9 digits" })
      .max(15, { message: "Phone number is too long" })
      .nullish(),
    services: z.array(z.number()).optional(),
  })
  .strict()
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
  });

export type BackendCreateEmployeeData = z.infer<
  typeof backendCreateEmployeeSchema
>;

export const createEmployeeErrorSchema = basicError.extend({
  affectedField: z
    .union([z.literal("confirmPassword"), z.literal("email")])
    .optional(),
});

export type CreateEmployeeError = z.infer<typeof createEmployeeErrorSchema>;

export const changeEmployeeDataSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "First name is required" })
    .max(50, { message: "First name is too long" }),
  lastName: z
    .string()
    .min(1, { message: "Last name is required" })
    .max(50, { message: "Last name is too long" }),
  phone: z
    .string()
    .min(9, { message: "Phone number must have at least 9 digits" })
    .max(15, { message: "Phone number is too long" })
    .nullish(),
  services: primarySecondaryServiceChangeSchema,
});

export type EmployeeChangeData = z.infer<typeof changeEmployeeDataSchema>;

export const changeEmployeeDataResolver = zodResolver(changeEmployeeDataSchema);

export const backendChangeEmployeeDataSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "First name is required" })
    .max(50, { message: "First name is too long" }),
  lastName: z
    .string()
    .min(1, { message: "Last name is required" })
    .max(50, { message: "Last name is too long" }),
  phone: z
    .string()
    .min(9, { message: "Phone number must have at least 9 digits" })
    .max(15, { message: "Phone number is too long" })
    .nullish(),
  services: z.array(z.number()).optional(),
});

export type BackendEmployeeChangeData = z.infer<
  typeof backendChangeEmployeeDataSchema
>;

export const employeeIdSchema = z.object({
  employeeId: z.number().int(),
});

export type EmployeeIdData = z.infer<typeof employeeIdSchema>;

export const employeeQueryOptions = z.object({
  includeVisits: stringifiedBoolean.optional(),
});

export type EmployeeQueryOptions = z.infer<typeof employeeQueryOptions>;

export const servicesWorkingHours = z.object({
  period: z
    .string()
    .refine((value) => {
      return (
        value.split("-").length === 2 &&
        value[0]?.length === 4 &&
        value[1]?.length === 2
      );
    })
    .optional(),
  serviceIds: z.array(z.number()).optional(),
  reoccurrence: z.number().int().optional(),
  reoccurrenceType: z.nativeEnum(ReoccurrenceType).optional(),
  excludeFrom: z.string().datetime().optional(),
  excludeTo: z.string().datetime().optional(),
});

export type ServicesWorkingHoursOptions = z.infer<typeof servicesWorkingHours>;

export const employeeWorkingHours = z.object({
  period: z
    .string()
    .refine((value) => {
      return (
        value.split("-").length === 2 &&
        value[0]?.length === 4 &&
        value[1]?.length === 2
      );
    })
    .optional(),
  reoccurrence: z.number().int().optional(),
  reoccurrenceType: z.nativeEnum(ReoccurrenceType).optional(),
  visitIds: z.array(z.number()).optional(),
  excludeFrom: z.string().datetime().optional(),
  excludeTo: z.string().datetime().optional(),
});

export type EmployeeWorkingHoursOptions = z.infer<typeof employeeWorkingHours>;

export const employeeBusyHoursQuerySchema = z.object({
  period: z.string().optional(),
  visitIds: z.string().optional(),
  reoccurrence: z.string().optional(),
  reoccurrenceType: z.nativeEnum(ReoccurrenceType).optional(),
  excludeFrom: z.string().datetime().optional(),
  excludeTo: z.string().datetime().optional(),
});

export type EmployeeBusyHoursQueryType = z.infer<
  typeof employeeBusyHoursQuerySchema
>;
