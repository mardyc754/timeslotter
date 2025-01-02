import { FrequencyValue } from '@prisma/client';
import { z } from 'zod';

export const linkPrimarySecondaryServiceSchema = z.object({
  primaryServiceId: z.number().int(),
  secondaryServiceId: z.number().int()
});

export type PrimarySecondaryIds = z.infer<
  typeof linkPrimarySecondaryServiceSchema
>;

export const getAllServicesQuerySchema = z.object({
  includeEmployees: z
    .string()
    .transform((val) => val === 'true')
    .optional(),
  primaryOnly: z
    .string()
    .transform((val) => val === 'true')
    .optional()
});

export type GetAllServicesQueryType = z.infer<typeof getAllServicesQuerySchema>;

export const serviceBusyHoursQuerySchema = z.object({
  period: z.string().optional(),
  serviceIds: z.string().optional(),
  frequency: z.nativeEnum(FrequencyValue).optional(),
  excludeFrom: z.string().datetime().optional(),
  excludeTo: z.string().datetime().optional()
});

export type ServiceBusyHoursQueryType = z.infer<
  typeof serviceBusyHoursQuerySchema
>;
