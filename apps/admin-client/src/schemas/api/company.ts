import { z } from 'zod';

import { emailServerDataSchema } from '../forms/company';

export const bookingRulesSchema = z.object({
  id: z.number().int(),
  availableSlotOffset: z.number().int(),
  workingFrom: z.string(),
  workingTo: z.string(),
  hoursWithoutFreeCancellation: z.number().int(),
  percentageToPayOnCancellation: z.number().int(),
  addressRequired: z.boolean()
});

export const companySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  phone: z.string(),
  email: z.string().email(),
  bookingRules: bookingRulesSchema.nullable(),
  emailServerConfig: emailServerDataSchema.nullable()
});

export type Company = z.infer<typeof companySchema>;

export const emailServerConfigSchema = emailServerDataSchema.extend({
  id: z.number().int()
});

export type EmailServerConfig = z.infer<typeof emailServerConfigSchema>;
