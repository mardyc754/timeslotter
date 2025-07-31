import { z } from "zod";

export const address = z.object({
  id: z.number().int(),
  street: z.string().max(100),
  houseNumber: z.string().max(6),
  postCode: z.string().length(6),
});

export type Address = z.infer<typeof address>;
