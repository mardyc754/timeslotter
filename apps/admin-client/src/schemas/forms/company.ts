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
