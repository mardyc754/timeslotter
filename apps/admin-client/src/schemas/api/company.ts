import { z } from 'zod';

import { emailServerDataSchema } from '../forms/email';
import { paymentGatewayConfigSchema } from '../forms/payment';
import { smsGatewaySchema } from '../forms/sms';
import { emailNotificationConfigSchema } from './emailNotification';
import { smsNotificationConfigSchema } from './smsNotification';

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
  smsGatewayConfig: smsGatewaySchema.nullable(),
  emailNotifications: emailNotificationConfigSchema.array(),
  smsNotifications: smsNotificationConfigSchema.array(),
  stripeGatewayConfig: paymentGatewayConfigSchema.nullable()
});

export type Company = z.infer<typeof companySchema>;
