import { z } from "zod";

import { emailServerDataSchema } from "../forms/email";
import { paymentGatewayConfigSchema } from "../forms/payment";
import { smsGatewaySchema } from "../forms/sms";
import { addressSchema } from "./address";

export const bookingRulesSchema = z.object({
  id: z.number().int(),
  availableSlotOffset: z.number().int(),
  workingFrom: z.string(),
  workingTo: z.string(),
  hoursWithoutFreeCancellation: z.number().int(),
  percentageToPayOnCancellation: z.number().int(),
  addressRequired: z.boolean(),
  maximumBookingDaysAhead: z.number().int(),
  changed: z.boolean(),
  freeWeekdays: z.array(z.number().int()),
  minGapBetweenVisits: z.number().min(0).max(120),
});

export type BookingRules = z.infer<typeof bookingRulesSchema>;

export const companySchema = z.object({
  id: z.number().int(),
  subdomain: z.string(),
  name: z.string(),
  phone: z.string(),
  email: z.string().email(),
  homepageMainTitle: z.string(),
  homepageSubTitle: z.string(),
  bookingRules: bookingRulesSchema.nullable(),
  companyAddress: addressSchema.nullable(),
});

export const companyWithGatewaySchema = companySchema.extend({
  hasPaymentGateway: z.boolean(),
});

export const fullCompanySchema = companySchema.extend({
  emailServerConfig: emailServerDataSchema.nullable(),
  smsGatewayConfig: smsGatewaySchema.nullable(),
  stripeGatewayConfig: paymentGatewayConfigSchema.nullable(),
});

export const emptyCompanySchema = fullCompanySchema.extend({
  id: z.literal(0),
  name: z.literal(""),
  phone: z.literal(""),
  email: z.literal(""),
  homepageMainTitle: z.literal(""),
  homepageSubTitle: z.literal(""),
});

export const companyWithManagersSchema = fullCompanySchema.extend({
  managers: z.array(
    z.object({
      id: z.number().int(),
      email: z.string().email(),
    }),
  ),
});

export type Company = z.infer<typeof companySchema>;

export type CompanyWithGateway = z.infer<typeof companyWithGatewaySchema>;

export type FullCompany = z.infer<typeof fullCompanySchema>;

export type CompanyWithManagers = z.infer<typeof companyWithManagersSchema>;
