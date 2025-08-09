import { z } from "zod";

export const addressSchema = z.object({
  id: z.number().int(),
  street: z
    .string()
    .min(1, {
      message: "Street name is required",
    })
    .max(100, { message: "Street name is too long" }),
  city: z
    .string()
    .min(1, {
      message: "City name is required",
    })
    .max(100, { message: "City name is too long" }),
  houseNumber: z
    .string()
    .min(1, {
      message: "House number is required",
    })
    .max(6, { message: "House number is too long" }),
  postCode: z
    .string()
    .length(6, { message: "Postcode must be exactly 6 characters long" }),
});

export type Address = z.infer<typeof addressSchema>;
