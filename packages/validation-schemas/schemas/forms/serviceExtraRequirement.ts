import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { decimalToFloat } from "../common";

export const createServiceExtraRequirementSchema = z.object({
  name: z.string().max(100, { message: "Name is too long" }),
  description: z
    .string()
    .max(500, { message: "Description is too long" })
    .nullable(),
  price: decimalToFloat.nullable(),
});

export type CreateServiceExtraRequirementData = z.infer<
  typeof createServiceExtraRequirementSchema
>;

export const parsedCreateServiceExtraRequirementSchema =
  createServiceExtraRequirementSchema.extend({
    price: z.number().nullable(),
  });

export type ParsedCreateServiceExtraRequirementData = z.infer<
  typeof createServiceExtraRequirementSchema
>;

export const createServiceExtraRequirementResolver = zodResolver(
  createServiceExtraRequirementSchema,
);

export const changeServiceExtraRequirementResolver = zodResolver(
  createServiceExtraRequirementSchema,
);
