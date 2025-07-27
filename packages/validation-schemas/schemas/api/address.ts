import { z } from "zod";

export const address = z
  .object({
    street: z.string().max(100),
    houseNumber: z.string().max(6),
    postCode: z.string().length(6),
  })
  .strict();

export type Address = z.infer<typeof address>;
