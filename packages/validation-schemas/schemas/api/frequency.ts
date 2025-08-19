import { ReoccurrenceType } from "../../types/enums";
import z from "zod";

export const frequencySchema = z.object({
  id: z.number().int(),
  name: z.string().min(2).max(100),
  reoccurrence: z.number().int(),
  reoccurrenceType: z.nativeEnum(ReoccurrenceType).nullable(),
  discountPercentage: z.number().min(0).max(100).nullable(),
  stripeCouponId: z.string().max(100).nullable(),
});

export type Frequency = z.infer<typeof frequencySchema>;
