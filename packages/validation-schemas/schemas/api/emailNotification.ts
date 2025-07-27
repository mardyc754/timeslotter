import { z } from "zod";

import {
  emailNotificationEventDataSchema,
  emailServerDataSchema,
} from "../forms/email";

export const emailServerConfigSchema = emailServerDataSchema.extend({
  id: z.number().int(),
});

export const emailNotificationConfigSchema =
  emailNotificationEventDataSchema.extend({
    id: z.number().int(),
  });

export type EmailNotificationConfig = z.infer<
  typeof emailNotificationConfigSchema
>;

export type EmailServerConfig = z.infer<typeof emailServerConfigSchema>;

export const notificationEventSchema = z.object({
  id: z.number().int(),
  name: z.string(),
});

export type NotificationEvent = z.infer<typeof notificationEventSchema>;

export const nullableEmailNotificationConfigSchema =
  emailNotificationConfigSchema.or(z.literal("").transform(() => null));
