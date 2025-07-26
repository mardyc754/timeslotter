import { FrequencyValue } from '@timeslotter/skeleton-db';
import { z } from 'zod';

export const changeServiceDataSchema = z
  .object({
    name: z.string().max(100),
    isPrimary: z.boolean().optional(),
    unit: z
      .object({
        shortName: z.string().max(12),
        fullName: z.string().max(40),
        price: z
          .number()
          .min(0.01, { message: 'Price must be greater than 0' })
          .max(9999.99, { message: 'Price must be less than 10000' }),
        duration: z.number().max(480)
      })
      .optional(),
    secondaryServices: z.number().int().array().optional(),
    // detergentsCost: z.number().optional(),
    frequencies: z.array(z.nativeEnum(FrequencyValue)).optional(),
    minNumberOfUnitsIfPrimary: z.coerce
      .number()
      .int()
      .max(500, { message: 'Minimum number of units must be less than 500' })
      .optional(),
    minCostIfPrimary: z
      .string()
      .transform((val) => parseFloat(val))
      .nullable()
      .optional()
  })
  .strict();

export type ChangeServiceData = z.infer<typeof changeServiceDataSchema>;

export const createServiceSchema = z.object({
  name: z.string().max(100),
  isPrimary: z.boolean().optional(),
  unit: z
    .object({
      shortName: z.string().max(40),
      fullName: z.string().max(40),
      price: z.number().max(300),
      duration: z.number().max(480)
    })
    .optional(),
  secondaryServices: z.number().int().array().optional(),
  // detergentsCost: z.number().optional(),
  frequencies: z.array(z.nativeEnum(FrequencyValue)).optional(),
  minNumberOfUnitsIfPrimary: z
    .number()
    .int()
    .max(500, { message: 'Minimum number of units must be less than 500' })
    .optional(),
  minCostIfPrimary: z
    .string()
    .transform((val) => parseFloat(val))
    .nullable()
    .optional()
});

export type CreateServiceData = z.infer<typeof createServiceSchema>;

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
