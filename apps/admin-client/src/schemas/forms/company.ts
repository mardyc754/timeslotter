import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

export const companySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  phone: z.string().max(15),
  email: z.string().email()
});

export type Company = z.infer<typeof companySchema>;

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
