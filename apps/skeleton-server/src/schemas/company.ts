import { z } from 'zod';

export const companySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  phone: z.string().max(15),
  email: z.string().email()
});

export type Company = z.infer<typeof companySchema>;
