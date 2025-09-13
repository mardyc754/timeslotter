import { z } from "zod";

export const basicError = z.object({
  message: z.string(),
});

export const ISOString = z.string().datetime();

export const decimalToFloat = z
  .string()
  .transform((val) =>
    isNaN(parseFloat(val.replace(",", ".")))
      ? 0
      : parseFloat(val.replace(",", ".")),
  );

export const price = z
  .string()
  .transform((val) => parseFloat(val))
  .refine(
    (val) => {
      return !isNaN(val);
    },
    { message: "Price must be a valid number" },
  )
  .refine((val) => val > 0, { message: "Price must be greater than 0" })
  .refine((val) => val < 10000, {
    message: "Price must be less than 10000",
  });

export const validPriceString = z
  .string()
  .refine(
    (val) => {
      return !isNaN(parseFloat(val));
    },
    { message: "Price must be a valid number" },
  )
  .refine((val) => parseFloat(val) > 0, {
    message: "Price must be greater than 0",
  })
  .refine((val) => parseFloat(val) < 10000, {
    message: "Price must be less than 10000",
  });

export type BackendBasicErrorData = z.infer<typeof basicError>;

export const timeSchema = z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
  message: "Invalid time format. Expected HH:mm.",
});

export const stringifiedBoolean = z
  .string()
  .refine((value) => value === "true" || value === "false");
