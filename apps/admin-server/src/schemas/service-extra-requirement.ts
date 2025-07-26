import z from 'zod';

export const createServiceExtraRequirementSchema = z.object({
  name: z.string().max(100, { message: 'Name is too long' }),
  description: z
    .string()
    .max(500, { message: 'Description is too long' })
    .nullable(),
  price: z
    .number()
    .min(0, { message: 'Price must be a positive number' })
    .nullable()
    .optional()
});

export type CreateServiceExtraRequirementData = z.infer<
  typeof createServiceExtraRequirementSchema
>;
