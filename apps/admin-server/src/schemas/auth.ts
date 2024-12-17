import { z } from 'zod';

import { UserRole } from '@/common/constants';

// import { LoginRole } from '@/common/constants';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().max(32)
});

export type LoginData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is too short' }).max(50),
  lastName: z.string().min(1, { message: 'Last name is too short' }).max(50),
  email: z.string().email(),
  password: z.string().max(32, { message: 'Password is too long' })
});

export type RegisterData = z.infer<typeof registerSchema>;

export const currentUserSchema = z.object({
  userId: z.number().int(),
  role: z.nativeEnum(UserRole),
  email: z.string().email()
});

export type CurrentUser = z.infer<typeof currentUserSchema>;

export const googleUserSchema = z.object({
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  picture: z.string(),
  accessToken: z.string(),
  refreshToken: z.string().optional()
});

export type GoogleUser = z.infer<typeof googleUserSchema>;
