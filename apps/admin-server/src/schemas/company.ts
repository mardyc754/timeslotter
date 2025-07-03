import { z } from 'zod';

import { timeSchema } from './common';

export const companySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  phone: z.string().max(15),
  email: z.string().email()
});

export type Company = z.infer<typeof companySchema>;

export const createCompanySchema = z.object({
  name: z.string().min(1, { message: 'Company name is required' }),
  phone: z
    .string()
    .min(9, { message: 'Phone number must have at least 9 digits' })
    .max(15, { message: 'Phone number is too long' }),
  email: z.string().email(),
  subdomain: z
    .string()
    .min(5, { message: 'Subdomain name is required' })
    .max(50, { message: 'Subdomain name is too long' })
    .refine((value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value), {
      message:
        'Subdomain can only contain lowercase letters, numbers, and hyphens'
    }),
  homepageMainTitle: z
    .string()
    .min(1, { message: 'Homepage main title is required' })
    .max(100, { message: 'Homepage main title is too long' }),
  homepageSubTitle: z
    .string()
    .max(100, { message: 'Homepage sub title is too long' })
});

export type CreateCompanyData = z.infer<typeof createCompanySchema>;

export const companyChangeDataSchema = createCompanySchema.omit({
  subdomain: true
});

export type CompanyChangeData = z.infer<typeof companyChangeDataSchema>;

export const changeBookingRulesSchema = z.object({
  availableSlotOffset: z.number().int().min(1),
  workingFrom: timeSchema,
  workingTo: timeSchema,
  hoursWithoutFreeCancellation: z.number().int().min(0).max(120),
  percentageToPayOnCancellation: z.number().int().min(1).max(100),
  addressRequired: z.boolean(),
  maximumBookingDaysAhead: z
    .number({ coerce: true })
    .int()
    .min(1, { message: 'Maximum booking days ahead must be at least 1' })
    .max(365, { message: 'Maximum booking days ahead must be at most 365' })
});

export type ChangeBookingRules = z.infer<typeof changeBookingRulesSchema>;

export const emailServerConfigUpsertSchema = z.object({
  host: z.string(),
  secure: z.boolean(),
  port: z.number().int(),
  authUser: z.string().email(),
  authPassword: z.string()
});

export type EmailServerConfigUpsert = z.infer<
  typeof emailServerConfigUpsertSchema
>;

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

export const smsGatewayConfigUpsertSchema = z.object({
  accountSid: z.string(),
  authToken: z.string(),
  from: z.string().min(1, { message: 'From is required' })
});

export type SmsGatewayConfigUpsert = z.infer<
  typeof smsGatewayConfigUpsertSchema
>;

export const paymentGatewayConfigUpsertSchema = z.object({
  stripePublishableKey: z.string().min(1),
  stripeSecretKey: z.string().min(1),
  stripeWebhookSecret: z.string().min(1)
});

export type PaymentGatewayConfigData = z.infer<
  typeof paymentGatewayConfigUpsertSchema
>;
