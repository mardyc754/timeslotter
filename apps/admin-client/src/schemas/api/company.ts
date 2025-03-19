import { z } from 'zod';

import { emailServerDataSchema } from '../forms/email';
import { emailNotificationConfigSchema } from './emailNotification';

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
  emailServerConfig: emailServerDataSchema.nullable(),
  emailNotifications: emailNotificationConfigSchema.array()
});

export type Company = z.infer<typeof companySchema>;
