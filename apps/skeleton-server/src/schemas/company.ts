import { z } from 'zod';

export const bookingRulesSchema = z.object({
  id: z.number().int(),
  availableSlotOffset: z.number().int(),
  workingFrom: z.string(),
  workingTo: z.string(),
  hoursWithoutFreeCancellation: z.number().int(),
  percentageToPayOnCancellation: z.number().int(),
  addressRequired: z.boolean(),
  maximumBookingDaysAhead: z.number().int()
});

export const smsGatewaySchema = z.object({
  accountSid: z.string().min(1, { message: 'Account SID is required' }),
  authToken: z.string().min(1, { message: 'Auth Token is required' }),
  from: z.string().min(1, { message: 'From number is required' })
});

export const emailServerDataSchema = z.object({
  host: z.string().min(1, { message: 'Host is required' }),
  port: z.coerce.number().int().min(1, { message: 'Port is required' }),
  secure: z.boolean(),
  authUser: z.string().min(1, { message: 'Username is required' }),
  authPassword: z.string().min(1, { message: 'Password is required' })
});

export const paymentGatewayConfigSchema = z.object({
  stripePublishableKey: z
    .string()
    .min(1, { message: 'Stripe publishable key is required' }),
  stripeSecretKey: z
    .string()
    .min(1, { message: 'Stripe secret key is required' }),
  stripeWebhookSecret: z
    .string()
    .min(1, { message: 'Stripe secret key is required' })
});

export const companySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  phone: z.string(),
  email: z.string().email(),
  subdomain: z.string().min(1, { message: 'Subdomain is required' }),
  bookingRules: bookingRulesSchema.nullable(),
  homepageMainTitle: z.string().nullable(),
  homepageSubTitle: z.string().nullable()
});

export type Company = z.infer<typeof companySchema>;

export const fullCompanySchema = companySchema.extend({
  emailServerConfig: emailServerDataSchema.nullable(),
  smsGatewayConfig: smsGatewaySchema.nullable(),
  stripeGatewayConfig: paymentGatewayConfigSchema.nullable()
});

export type FullCompany = z.infer<typeof fullCompanySchema>;

export const companyWithManagersSchema = fullCompanySchema.extend({
  managers: z.array(
    z.object({
      id: z.number().int(),
      email: z.string().email()
    })
  )
});

export type CompanyWithManagers = z.infer<typeof companyWithManagersSchema>;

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

export const createLookupTableSchema = z.object({
  databaseConfigId: z.number().int().min(1, {
    message: 'Database config ID is required'
  }),
  subdomain: z.string().min(1, { message: 'Subdomain is required' })
});

export type CreateLookupTableData = z.infer<typeof createLookupTableSchema>;
