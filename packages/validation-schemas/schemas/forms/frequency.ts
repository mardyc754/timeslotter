import { ReoccurrenceType } from "../../types/enums";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const createOrChangeFrequencySchema = z.object({
  name: z.string().min(2).max(100, {
    message: "Name must be between 2 and 100 characters long",
  }),
  reoccurrence: z.number({ coerce: true }).min(1).max(100, {
    message: "Reoccurrence must be between 1 and 100",
  }),
  reoccurrenceType: z.nativeEnum(ReoccurrenceType),
  discountPercentage: z
    .number({ coerce: true })
    .min(0)
    .max(100, {
      message: "Discount percentage must be between 0 and 100",
    })
    .nullable(),
});

export type CreateOrChangeFrequencyData = z.infer<
  typeof createOrChangeFrequencySchema
>;

export const createOrChangeFrequencyResolver = zodResolver(
  createOrChangeFrequencySchema,
);
