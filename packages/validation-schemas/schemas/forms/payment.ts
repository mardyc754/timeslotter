import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const paymentGatewayConfigSchema = z.object({
  stripePublishableKey: z
    .string()
    .min(1, { message: "Stripe publishable key is required" }),
  stripeSecretKey: z
    .string()
    .min(1, { message: "Stripe secret key is required" }),
  stripeWebhookSecret: z
    .string()
    .min(1, { message: "Stripe secret key is required" }),
});

export type PaymentGatewayConfigData = z.infer<
  typeof paymentGatewayConfigSchema
>;

export const paymentGatewayConfigResolver = zodResolver(
  paymentGatewayConfigSchema,
);

export const deletePaymentGatewayConfigSchema = z.literal("");

export type DeletePaymentGatewayConfigData = z.infer<
  typeof deletePaymentGatewayConfigSchema
>;
