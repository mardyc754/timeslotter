import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { deletePaymentGatewayConfigSchema } from "./payment";

export const emailServerDataSchema = z.object({
  host: z.string().min(1, { message: "Host is required" }),
  port: z.coerce.number().int().min(1, { message: "Port is required" }),
  secure: z.boolean(),
  authUser: z.string().min(1, { message: "Username is required" }),
  authPassword: z.string().min(1, { message: "Password is required" }),
});

export type EmailServerData = z.infer<typeof emailServerDataSchema>;

export const emailServerDataResolver = zodResolver(emailServerDataSchema);

export const emailNotificationEventDataSchema = z.object({
  enabledForClient: z.boolean(),
  enabledForEmployee: z.boolean(),
  notificationEventId: z.number().int(),
  subject: z.string().min(1, { message: "Subject is required" }),
  // emailBody: z.string().min(1, { message: 'Body is required' })
});

export type EmailNotificationEventData = z.infer<
  typeof emailNotificationEventDataSchema
>;

export const emailNotificationEventResolver = zodResolver(
  emailNotificationEventDataSchema,
);

export const deleteEmailServerConfigSchema = z.literal("");

export type DeleteEmailServerConfigData = z.infer<
  typeof deleteEmailServerConfigSchema
>;
