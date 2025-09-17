import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { addressSchema } from "../api/address";

export const createCompanySchema = z.object({
  name: z.string().min(1, { message: "Company name is required" }),
  phone: z
    .string()
    .min(9, { message: "Phone number must have at least 9 digits" })
    .max(15, { message: "Phone number is too long" }),
  email: z.string().email(),
  subdomain: z
    .string()
    .min(5, { message: "Subdomain name is required" })
    .max(50, { message: "Subdomain name is too long" })
    .refine((value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value), {
      message:
        "Subdomain can only contain lowercase letters, numbers, and hyphens",
    }),
  homepageMainTitle: z
    .string()
    .min(1, { message: "Homepage main title is required" })
    .max(100, { message: "Homepage main title is too long" }),
  homepageSubTitle: z
    .string()
    .max(100, { message: "Homepage sub title is too long" }),
  companyAddress: addressSchema.omit({ id: true }),
  themePaletteId: z.number().int().nullable(),
});

export type CreateCompanyData = z.infer<typeof createCompanySchema>;
export const createCompanyResolver = zodResolver(createCompanySchema);

export const companyChangeDataSchema = createCompanySchema.partial({
  homepageMainTitle: true,
  homepageSubTitle: true,
});

export type CompanyChangeData = z.infer<typeof companyChangeDataSchema>;

export const companyChangeDataResolver = zodResolver(companyChangeDataSchema);

export const createDatabaseSchema = z.object({
  subdomain: z
    .string()
    .min(5, { message: "Subdomain name is required" })
    .max(50, { message: "Subdomain name is too long" })
    .refine((value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value), {
      message:
        "Subdomain can only contain lowercase letters, numbers, and hyphens",
    }),
});

export type CreateDatabaseData = z.infer<typeof createDatabaseSchema>;
