import { PrismaClient, ThemePalette } from "../prisma/generated/prisma-admin";
import { exampleAdminSeed } from "./testSeedData";

export const createSeed = async (
  prisma: PrismaClient,
  createdThemePalettes: ThemePalette[],
  dbSeed: typeof exampleAdminSeed,
) => {
  let managers = await prisma.manager.findMany();
  if (managers.length === 0) {
    console.log("Creating managers...");
    managers = await prisma.manager.createManyAndReturn({
      data: await dbSeed.getManagers(),
    });
  }

  let companies = await prisma.company.findMany();
  if (companies.length === 0) {
    console.log("Creating companies...");
    companies = await prisma.company.createManyAndReturn({
      data: dbSeed.getCompanies(managers, createdThemePalettes),
    });
  }

  let databaseConfigs = await prisma.databaseConfig.findMany();
  if (!databaseConfigs.length) {
    console.log("Creating database configurations...");
    databaseConfigs = await prisma.databaseConfig.createManyAndReturn({
      data: dbSeed.getDatabaseConfigs(companies),
    });
  }

  let bookingRules = await prisma.bookingRules.findMany();
  if (!bookingRules.length) {
    console.log("Creating booking rules...");
    bookingRules = await prisma.bookingRules.createManyAndReturn({
      data: dbSeed.getBookingRules(companies),
    });
  }

  let companyAddresses = await prisma.companyAddress.findMany();
  if (!companyAddresses.length) {
    console.log("Creating company addresses...");
    companyAddresses = await prisma.companyAddress.createManyAndReturn({
      data: dbSeed.getCompanyAddresses(companies),
    });
  }

  console.log("Seeding results:");
  console.log("Created managers:", managers.length);
  console.log("Created companies:", companies.length);
  console.log("Created database configurations:", databaseConfigs.length);
  console.log("Created booking rules:", bookingRules.length);
  console.log("Created company addresses:", companyAddresses.length);
  console.log("Seeding completed.");
  console.log("Disconnecting from the database...");
};
