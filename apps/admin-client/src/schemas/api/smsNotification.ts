import { z } from 'zod';

import { smsGatewaySchema, smsNotificationSchema } from '../forms/sms';

export const SmsGatewayDataSchema = smsGatewaySchema.extend({
  id: z.number().int()
});

export const smsNotificationConfigSchema = smsNotificationSchema.extend({
  id: z.number().int()
});

export type SmsNotificationConfig = z.infer<typeof smsNotificationConfigSchema>;

export type SmsGatewayConfig = z.infer<typeof SmsGatewayDataSchema>;
