import { PrismaClientOptions } from "../prisma/generated/prisma-admin/runtime/library";
import { PrismaClient } from "../prisma/generated/prisma-admin";
import { withAccelerate } from "@prisma/extension-accelerate";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma || new PrismaClient().$extends(withAccelerate());

export function createPrismaClient(
  options: Pick<PrismaClientOptions, "datasources">,
) {
  return new PrismaClient({
    datasources: options.datasources,
  }); //.$extends(withAccelerate()); // There are some type issues when using accelerate with the createPrismaClient function
}

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
