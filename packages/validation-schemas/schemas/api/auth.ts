import { z } from "zod";

import { AuthType, UserRole } from "@/types/enums";

import { basicError } from "../common";
import { companySchema } from "./company";
import { employeeSchema } from "./employee";

export const authTypeSchema = z.nativeEnum(AuthType);

export const registrationSuccess = z.object({
  id: z.number().int(),
  email: z.string().email(),
  message: z.literal("User created succesfully"),
});

export const registrationError = basicError.merge(
  z.object({
    affectedField: z.literal("email").optional(),
  }),
);

export const loginSuccess = z.object({
  message: z.literal("Logged in successfully"),
  isAuthenticated: z.literal(true),
  role: z.nativeEnum(UserRole),
  email: z.string().email(),
  userId: z.number().int(),
});

export const loginError = basicError.merge(
  z.object({
    affectedField: z
      .union([z.literal("password"), z.literal("email")])
      .optional(),
  }),
);

export const logoutSuccess = z.object({
  message: z.literal("Logged out successfully"),
  isAuthenticated: z.literal(false),
});

export const adminUserSchema = employeeSchema.extend({
  role: z.literal(UserRole.ADMIN),
  company: companySchema.nullable(),
});

export const userSchema = adminUserSchema.or(z.object({}).strict());

export type RegistrationSuccessData = z.infer<typeof registrationSuccess>;

export type RegistrationErrorData = z.infer<typeof registrationError>;

export type LoginSuccessData = z.infer<typeof loginSuccess>;

export type LoginErrorData = z.infer<typeof loginError>;

export type LogoutSuccessData = z.infer<typeof logoutSuccess>;

export type User = z.infer<typeof userSchema>;

export type AdminUser = z.infer<typeof adminUserSchema>;

export type AuthenticatedUser = AdminUser;
