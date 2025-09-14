import { PrismaClient, Frequency } from "../prisma/generated/prisma";
import { exampleCompanyDbSeed } from "./testSeedData";
import * as bcrypt from "bcryptjs";

export const createSeed = async (
  prisma: PrismaClient,
  createdFrequencies: Frequency[],
  dbSeed: typeof exampleCompanyDbSeed,
) => {
  let serviceExtraRequirements =
    await prisma.serviceExtraRequirement.findMany();
  if (!serviceExtraRequirements.length) {
    console.log("Creating service extra requirements...");
    serviceExtraRequirements = await Promise.all([
      ...dbSeed.serviceExtraRequirements.map((ser) =>
        prisma.serviceExtraRequirement.create({
          data: ser,
        }),
      ),
    ]);
    console.log(
      "Created service extra requirements:",
      serviceExtraRequirements.length,
    );
  }

  let employees = await prisma.employee.findMany();

  if (!employees.length) {
    console.log("Creating employees...");
    employees = await prisma.employee.createManyAndReturn({
      data: await dbSeed.getEmployees(),
    });
    console.log("Created employees:", employees.length);
    employees.forEach((employee) => {
      console.log(`- ${employee.firstName} ${employee.lastName}`);
    });
  }

  let services = await prisma.service.findMany();
  if (!services.length) {
    console.log("Creating services...");
    services = await Promise.all([
      ...dbSeed
        .getServices(createdFrequencies, serviceExtraRequirements, employees)
        .map((service) =>
          prisma.service.create({
            data: service,
          }),
        ),
    ]);
    console.log("Created services:", services.length);
  }

  let clients = await prisma.client.findMany();
  if (clients.length === 0) {
    console.log("No clients found. Creating default clients...");
    // Create a default client if none exist
    clients = await prisma.client.createManyAndReturn({
      data: await dbSeed.getClients(),
    });
    console.log("Created clients:", clients.length);
  }

  let employeeRatings = await prisma.employeeRating.findMany();
  if (employeeRatings.length === 0) {
    console.log("No employee ratings found. Creating default ratings...");
    // Create default employee ratings if none exist
    employeeRatings = await prisma.employeeRating.createManyAndReturn({
      data: dbSeed.getRatings(clients, employees),
    });
    console.log("Created employee ratings:", employeeRatings.length);
  }

  console.log("creating example user...");
  const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

  const exampleUser = await prisma.client.create({
    data: {
      firstName: "Jan",
      lastName: "Kowalski",
      email: "jan.kowalski@example.com",
      phone: "+48123123123",
      password: hashedPassword,
    },
  });
  console.log("Example user created:", exampleUser);
};
