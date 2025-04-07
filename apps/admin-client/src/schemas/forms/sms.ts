import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

export const smsGatewaySchema = z.object({
  accountSid: z.string().min(1, { message: 'Account SID is required' }),
  authToken: z.string().min(1, { message: 'Auth Token is required' }),
  from: z.string().min(1, { message: 'From number is required' })
});

export type SmsGatewayData = z.infer<typeof smsGatewaySchema>;

export const smsGatewayDataResolver = zodResolver(smsGatewaySchema);

export const smsNotificationEventDataSchema = z.object({
  enabledForClient: z.boolean(),
  enabledForEmployee: z.boolean(),
  body: z.string().min(1, { message: 'Body is required' })
});

export type SmsNotificationEventData = z.infer<
  typeof smsNotificationEventDataSchema
>;

export const smsNotificationEventResolver = zodResolver(
  smsNotificationEventDataSchema
);
