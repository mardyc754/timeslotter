import { PrismaClient, ThemePalette } from "../prisma/generated/prisma-admin";
import { exampleAdminSeed } from "./testSeedData";
import * as bcrypt from "bcryptjs";

export const createSeed = async (
  prisma: PrismaClient,
  createdThemePalettes: ThemePalette[],
  dbSeed: typeof exampleAdminSeed,
) => {
  const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

  let managers = await prisma.manager.findMany();
  if (managers.length === 0) {
    console.log("Creating managers...");
    managers = await prisma.manager.createManyAndReturn({
      data: [
        {
          email: "john.doe@example.com",
          firstName: "John",
          lastName: "Doe",
          password: hashedPassword,
          phone: "123-456-7890",
        },
        {
          email: "jane.doe@example.com",
          firstName: "Jane",
          lastName: "Doe",
          password: hashedPassword,
          phone: "123-456-7890",
        },
        {
          email: "jim.beam@example.com",
          firstName: "Jim",
          lastName: "Beam",
          password: hashedPassword,
          phone: "123-456-7890",
        },
      ],
    });
  }

  let companies = await prisma.company.findMany();
  if (companies.length === 0) {
    console.log("Creating companies...");
    companies = await prisma.company.createManyAndReturn({
      data: [
        {
          name: "Test Company",
          subdomain: "test-company",
          email: "test.company@example.com",
          phone: "123-456-7890",
          homepageMainTitle: "Welcome to Test Company",
          homepageSubTitle: "We are glad to have you here.",
          managerId: managers[0]!.id,
          themePaletteId: createdThemePalettes[0]!.id,
        },
        {
          name: "Another Test Company",
          subdomain: "another-test-company",
          email: "another.test.company@example.com",
          phone: "123-456-7890",
          homepageMainTitle: "Welcome to Another Test Company",
          homepageSubTitle: "We are glad to have you here.",
          managerId: managers[1]!.id,
          themePaletteId: createdThemePalettes[1]!.id,
        },
        {
          name: "Yet Another Test Company",
          subdomain: "yet-another-test-company",
          email: "yet.another.test.company@example.com",
          phone: "123-456-7890",
          homepageMainTitle: "Welcome to Yet Another Test Company",
          homepageSubTitle: "We are glad to have you here.",
          managerId: managers[2]!.id,
          themePaletteId: createdThemePalettes[2]!.id,
        },
      ],
    });
  }

  let databaseConfigs = await prisma.databaseConfig.findMany();
  if (!databaseConfigs.length) {
    console.log("Creating database configurations...");
    databaseConfigs = await prisma.databaseConfig.createManyAndReturn({
      data: [
        {
          companyId: companies[0]!.id,
          databaseUrl:
            "postgresql://user2:password2@localhost:5434/tenant_company1",
        },
        {
          companyId: companies[1]!.id,
          databaseUrl:
            "postgresql://user2:password2@localhost:5434/tenant_company2",
        },
        {
          companyId: companies[2]!.id,
          databaseUrl:
            "postgresql://user2:password2@localhost:5434/tenant_company3",
        },
      ],
    });
  }

  let bookingRules = await prisma.bookingRules.findMany();
  if (!bookingRules.length) {
    console.log("Creating booking rules...");
    bookingRules = await prisma.bookingRules.createManyAndReturn({
      data: [
        {
          companyId: companies[0]!.id,
          availableSlotOffset: 30,
          workingFrom: "08:00",
          workingTo: "18:00",
          hoursWithoutFreeCancellation: 24,
          percentageToPayOnCancellation: 50,
          addressRequired: false,
          maximumBookingDaysAhead: 180,
          minGapBetweenVisits: 30,
          changed: false,
          freeWeekdays: [0, 6],
        },
        {
          companyId: companies[1]!.id,
          availableSlotOffset: 30,
          workingFrom: "09:00",
          workingTo: "17:00",
          hoursWithoutFreeCancellation: 12,
          percentageToPayOnCancellation: 75,
          addressRequired: false,
          maximumBookingDaysAhead: 80,
          minGapBetweenVisits: 15,
          changed: false,
          freeWeekdays: [6],
        },
        {
          companyId: companies[2]!.id,
          availableSlotOffset: 15,
          workingFrom: "08:00",
          workingTo: "18:00",
          hoursWithoutFreeCancellation: 24,
          percentageToPayOnCancellation: 50,
          addressRequired: false,
          maximumBookingDaysAhead: 180,
          minGapBetweenVisits: 5,
          changed: false,
          freeWeekdays: [],
        },
      ],
    });
  }

  let companyAddresses = await prisma.companyAddress.findMany();
  if (!companyAddresses.length) {
    console.log("Creating company addresses...");
    companyAddresses = await prisma.companyAddress.createManyAndReturn({
      data: [
        {
          companyId: companies[0]!.id,
          street: "123 Main St",
          houseNumber: "1A",
          postCode: "12-345",
          city: "Anytown",
        },
        {
          companyId: companies[1]!.id,
          street: "456 Elm St",
          city: "Othertown",
          houseNumber: "2B",
          postCode: "23-456",
        },
        {
          companyId: companies[2]!.id,
          street: "789 Oak St",
          city: "Sometown",
          houseNumber: "3C",
          postCode: "54-321",
        },
      ],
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
