import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const smsGatewaySchema = z.object({
  accountSid: z
    .string()
    .length(34, { message: "Account SID must be 34 characters" }),
  authToken: z.string().min(1, { message: "Auth Token is required" }),
  from: z.string().min(1, { message: "From number is required" }),
});

export type SmsGatewayData = z.infer<typeof smsGatewaySchema>;

export const smsGatewayDataResolver = zodResolver(smsGatewaySchema);

export const smsNotificationSchema = z.object({
  enabledForClient: z.boolean(),
  enabledForEmployee: z.boolean(),
  notificationEventId: z.number().int(),
  body: z.string().min(1, { message: "Body is required" }),
});

export type SmsNotificationData = z.infer<typeof smsNotificationSchema>;

export const smsNotificationEventResolver = zodResolver(smsNotificationSchema);
