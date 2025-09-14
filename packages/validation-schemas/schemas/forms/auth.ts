import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const loginDataValidator = z.object({
  email: z.string().email(),
  password: z
    .string()
    .min(8, { message: "Password must be atleast 8 characters" })
    .max(32, { message: "Password must be atmost 32 characters" }),
});

export const registrationDataValidator = loginDataValidator
  .extend({
    firstName: z.string().min(1, { message: "First name required" }).max(50),
    lastName: z.string().min(1, { message: "Last name required" }).max(50),
    confirmPassword: z
      .string()
      .min(8, { message: "Password must be atleast 8 characters" })
      .max(32, { message: "Password is too long" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const reservationAppRegistrationSchema = loginDataValidator
  .extend({
    confirmPassword: z
      .string()
      .min(8, { message: "Password must be atleast 8 characters" })
      .max(32, { message: "Password is too long" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const googleUserSchema = z.object({
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  picture: z.string(),
  accessToken: z.string(),
  refreshToken: z.string().optional(),
});

export const changeUserDataSchema = z.object({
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
});

export type ChangeUserData = z.infer<typeof changeUserDataSchema>;

export type LoginData = z.infer<typeof loginDataValidator>;

export type RegistrationData = z.infer<typeof registrationDataValidator>;

export type ReservationAppRegistrationData = z.infer<
  typeof reservationAppRegistrationSchema
>;

export type GoogleUser = z.infer<typeof googleUserSchema>;

export const loginDataResolver = zodResolver(loginDataValidator);

export const reservationAppRegistrationDataResolver = zodResolver(
  reservationAppRegistrationSchema,
);

export const registrationDataResolver = zodResolver(registrationDataValidator);

export const changeUserDataResolver = zodResolver(changeUserDataSchema);
