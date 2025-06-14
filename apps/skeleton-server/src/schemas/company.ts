import { z } from 'zod';

export const companySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  phone: z.string().max(15),
  email: z.string().email()
});

export type Company = z.infer<typeof companySchema>;

export const emailNotificationUpsertSchema = z.object({
  enabledForClient: z.boolean(),
  enabledForEmployee: z.boolean(),
  subject: z.string().min(1, { message: 'Subject is required' })
  // emailBody: z.string().min(1, { message: 'Body is required' })
});

export type EmailNotificationUpsertData = z.infer<
  typeof emailNotificationUpsertSchema
>;

export const smsNotificationUpsertSchema = z.object({
  enabledForClient: z.boolean(),
  enabledForEmployee: z.boolean(),
  body: z.string().min(1, { message: 'Body is required' })
});

export type SmsNotificationUpsertData = z.infer<
  typeof smsNotificationUpsertSchema
>;
