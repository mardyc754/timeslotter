import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const companyChangeDataSchema = z.object({
  name: z.string().min(1, { message: 'Company name is required' }),
  phone: z
    .string()
    .min(9, { message: 'Phone number must have at least 9 digits' })
    .max(15, { message: 'Phone number is too long' }),
  email: z.string().email()
});

export type CompanyChangeData = z.infer<typeof companyChangeDataSchema>;

export const companyChangeDataResolver = zodResolver(companyChangeDataSchema);

export const emailServerDataSchema = z.object({
  host: z.string().min(1, { message: 'Host is required' }),
  port: z.coerce.number().int().min(1, { message: 'Port is required' }),
  secure: z.boolean(),
  authUser: z.string().min(1, { message: 'Username is required' }),
  authPassword: z.string().min(1, { message: 'Password is required' })
});

export type EmailServerData = z.infer<typeof emailServerDataSchema>;

export const emailServerDataResolver = zodResolver(emailServerDataSchema);
