import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Frequency } from "../../types/enums";

import { basicError, price, validPriceString } from "../common";
const primarySecondaryServiceChangeSchema = z.object({
  primaryServices: z
    .array(
      z.object({
        value: z.number().int(),
        label: z.string().min(2).max(100),
      }),
    )
    .default(() => []),
  secondaryServices: z
    .array(
      z.object({
        value: z.number().int(),
        label: z.string().min(2).max(100),
      }),
    )
    .default(() => []),
});

export const updateServiceSchema = z.object({
  unit: z.object({
    // price: z.number().min(0.01, { message: 'Price must be greater than 0' })
    price: price,
  }),
});

export const updateServiceResolver = zodResolver(updateServiceSchema);

export type UpdateServiceData = z.infer<typeof updateServiceSchema>;

export const createServiceDataSchema = z
  .object({
    name: z
      .string()
      .min(1, { message: "Name is required" })
      .max(50, { message: "Name is too long" }),
    unit: z
      .object({
        fullName: z
          .string()
          .min(1, { message: "Unit name is required" })
          .max(50, { message: "Unit name is too long" }),
        price: price,
        shortName: z
          .string()
          .min(1, { message: "Short name is required" })
          .max(10, { message: "Short name is too long" }),
        duration: z.coerce
          .number()
          .int()
          .min(1, { message: "Duration must be greater than 0" })
          .max(480, { message: "Duration must be less than 8 hours" }),
      })
      .strict()
      .optional(),
    isPrimary: z.boolean(),
    minNumberOfUnitsIfPrimary: z.coerce
      .number()
      .int()
      .max(500, { message: "Minimum number of units must be less than 500" })
      .optional(),
    minCostIfPrimary: z.coerce
      .string()
      .transform((val) => parseFloat(val))
      .optional(),
    secondaryServices: z
      .array(
        z.object({
          value: z.number().int(),
          label: z.string(),
        }),
      )
      .default(() => []),
    frequencies: z
      .array(
        z.object({
          label: z.string().min(2).max(100),
          value: z.nativeEnum(Frequency),
        }),
      )
      .default(() => []),
    serviceExtraRequirements: z
      .array(
        z.object({
          value: z.number().int(),
          label: z.string().min(2).max(100),
        }),
      )
      .default(() => []),
  })
  .refine(
    (data) => {
      if (!data.isPrimary) return true;
      if (data.minCostIfPrimary) return true;
      if (!data.minCostIfPrimary && (data.minNumberOfUnitsIfPrimary ?? 0) > 0)
        return true;

      return false;
    },
    {
      message:
        "Primary service must have minimum number of units or minimum cost",
      path: ["minCostIfPrimary"],
    },
  )
  .refine(
    (data) => {
      if (!data.isPrimary) return true;
      if (data.minNumberOfUnitsIfPrimary) return true;
      if ((data?.minCostIfPrimary ?? 0) > 0) return true;
    },
    {
      message:
        "Primary service must have minimum number of units or minimum cost",
      path: ["minNumberOfUnitsIfPrimary"],
    },
  );

export type CreateServiceData = z.infer<typeof createServiceDataSchema>;

export const createServiceErrorSchema = basicError.extend({
  affectedField: z
    .union([
      z.literal("name"),
      z.literal("unit.fullName"),
      z.literal("unit.shortName"),
      z.literal("unit.price"),
      z.literal("secondaryServices"),
      z.literal("minNumberOfUnitsIfPrimary"),
      z.literal("minCostIfPrimary"),
    ])
    .optional(),
});

export type CreateServiceError = z.infer<typeof createServiceErrorSchema>;

export const createServiceResolver = zodResolver(createServiceDataSchema);

export const changeServiceDataSchema = z
  .object({
    name: z
      .string()
      .min(1, { message: "Name is required" })
      .max(50, { message: "Name is too long" }),
    unit: z
      .object({
        fullName: z
          .string()
          .min(1, { message: "Unit name is required" })
          .max(50, { message: "Unit name is too long" }),
        price: validPriceString,
        shortName: z
          .string()
          .min(1, { message: "Short name is required" })
          .max(12, { message: "Short name is too long" }),
        duration: z.coerce
          .number()
          .int()
          .min(1, { message: "Duration must be greater than 0" })
          .max(480, { message: "Duration must be less than 8 hours" }),
      })
      .strict()
      .optional(),
    isPrimary: z.boolean(),
    minNumberOfUnitsIfPrimary: z.coerce
      .number()
      .int()
      .max(500, { message: "Minimum number of units must be less than 500" })
      .optional(),
    minCostIfPrimary: z
      .string()
      .transform((val) => parseFloat(val))
      .optional(),
    secondaryServices: z
      .array(
        z.object({
          value: z.number().int(),
          label: z.string(),
        }),
      )
      .default(() => []),
    frequencies: z
      .array(
        z.object({
          label: z.string().min(2).max(100),
          value: z.nativeEnum(Frequency),
        }),
      )
      .default(() => []),
    serviceExtraRequirements: z
      .array(
        z.object({
          value: z.number().int(),
          label: z.string().min(2).max(100),
        }),
      )
      .default(() => []),
  })
  .refine(
    (data) => {
      if (!data.isPrimary) return true;
      if (data.minCostIfPrimary) return true;
      if (!data.minCostIfPrimary && (data.minNumberOfUnitsIfPrimary ?? 0) > 0)
        return true;

      return false;
    },
    {
      message:
        "Primary service must have minimum number of units or minimum cost",
      path: ["minCostIfPrimary"],
    },
  )
  .refine(
    (data) => {
      if (!data.isPrimary) return true;
      if (data.minNumberOfUnitsIfPrimary) return true;
      if ((data?.minCostIfPrimary ?? 0) > 0) return true;
    },
    {
      message:
        "Primary service must have minimum number of units or minimum cost",
      path: ["minNumberOfUnitsIfPrimary"],
    },
  );

export type ChangeServiceData = z.infer<typeof changeServiceDataSchema>;

export const changeServiceDataResolver = zodResolver(changeServiceDataSchema);

//!!! TODO: Unify this between frontent and backend
export const backendChangeServiceDataSchema = z
  .object({
    name: z.string().max(100),
    isPrimary: z.boolean().optional(),
    unit: z
      .object({
        shortName: z.string().max(12),
        fullName: z.string().max(40),
        price: z
          .number()
          .min(0.01, { message: "Price must be greater than 0" })
          .max(9999.99, { message: "Price must be less than 10000" }),
        duration: z.number().max(480),
      })
      .optional(),
    secondaryServices: z.number().int().array().optional(),
    frequencies: z.array(z.nativeEnum(Frequency)).optional(),
    minNumberOfUnitsIfPrimary: z.coerce
      .number()
      .int()
      .max(500, { message: "Minimum number of units must be less than 500" })
      .optional(),
    minCostIfPrimary: z
      .string()
      .transform((val) => parseFloat(val))
      .nullable()
      .optional(),
    serviceExtraRequirements: z
      .number()
      .int()
      .array()
      .default(() => []),
  })
  .strict();

export type BackendChangeServiceData = z.infer<
  typeof backendChangeServiceDataSchema
>;

export const backendCreateServiceSchema = z.object({
  name: z.string().max(100),
  isPrimary: z.boolean().optional(),
  unit: z
    .object({
      shortName: z.string().max(40),
      fullName: z.string().max(40),
      price: z.number().max(300),
      duration: z.number().max(480),
    })
    .optional(),
  secondaryServices: z.number().int().array().optional(),
  // detergentsCost: z.number().optional(),
  frequencies: z.array(z.nativeEnum(Frequency)).optional(),
  minNumberOfUnitsIfPrimary: z
    .number()
    .int()
    .max(500, { message: "Minimum number of units must be less than 500" })
    .optional(),
  minCostIfPrimary: z
    .string()
    .transform((val) => parseFloat(val))
    .nullable()
    .optional(),
  serviceExtraRequirements: z.number().int().array(),
});

export type BackendCreateServiceData = z.infer<
  typeof backendCreateServiceSchema
>;

export const linkPrimarySecondaryServiceSchema = z.object({
  primaryServiceId: z.number().int(),
  secondaryServiceId: z.number().int(),
});

export type PrimarySecondaryIds = z.infer<
  typeof linkPrimarySecondaryServiceSchema
>;

export const getAllServicesQuerySchema = z.object({
  includeEmployees: z
    .string()
    .transform((val) => val === "true")
    .optional(),
  primaryOnly: z
    .string()
    .transform((val) => val === "true")
    .optional(),
});

export type GetAllServicesQueryType = z.infer<typeof getAllServicesQuerySchema>;

export const serviceBusyHoursQuerySchema = z.object({
  period: z.string().optional(),
  serviceIds: z.string().optional(),
  frequency: z.nativeEnum(Frequency).optional(),
  excludeFrom: z.string().datetime().optional(),
  excludeTo: z.string().datetime().optional(),
});

export type ServiceBusyHoursQueryType = z.infer<
  typeof serviceBusyHoursQuerySchema
>;
