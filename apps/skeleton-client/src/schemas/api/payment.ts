import { z } from 'zod';

export const createCheckoutSessionSchema = z.object({
  clientSecret: z.string()
});

export type CreateCheckoutSessionResponse = z.infer<
  typeof createCheckoutSessionSchema
>;

export const sessionStatusSchema = z.object({
  status: z.enum(['complete', 'processing', 'requires_payment_method']),
  customer_email: z.string().email()
});

export type SessionStatusResponse = z.infer<typeof sessionStatusSchema>;

export const publishableKeySchema = z.object({
  publishableKey: z.string()
});
