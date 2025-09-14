import { PrismaClient } from "../prisma/generated/prisma";
import { createSeed } from "./createSeed";
import { defaultCreatedFrequencies } from "./lookupTableData";

import {
  carWorkshopDbSeed,
  cleaningCompanyDbSeed,
  exampleCompanyDbSeed,
  hairSalonDbSeed,
  medicalOfficeDbSeed,
  plumberDbSeed,
} from "./testSeedData";

const prisma = new PrismaClient();
async function fillUpLookupTables() {
  const existingFrequencies = await prisma.frequency.findMany();
  let createdFrequencies = existingFrequencies;

  console.log("Seeding lookup tables...");
  if (existingFrequencies.length === 0) {
    console.log("Creating frequencies...");

    createdFrequencies = await prisma.frequency.createManyAndReturn({
      data: defaultCreatedFrequencies,
    });
  }

  console.log(`Lookup tables created`);
  console.log(`Created frequencies: ${createdFrequencies.length}`);

  return createdFrequencies;
}

async function main() {
  const createdFrequencies = await fillUpLookupTables();
  console.log(process.argv);
  // if (process.env.NODE_ENV !== "production") {
  await createSeed(
    prisma,
    createdFrequencies,
    // @ts-expect-error
    // carWorkshopDbSeed
    // exampleCompanyDbSeed
    hairSalonDbSeed,
    // medicalOfficeDbSeed
    // plumberDbSeed
    // cleaningCompanyDbSeed
  );
  // }
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
