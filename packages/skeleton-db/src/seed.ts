import { FrequencyValue, PrismaClient } from "../prisma/generated/prisma";

const prisma = new PrismaClient();
async function main() {
  const existingFrequencies = await prisma.frequency.findMany();
  let createdFrequencies = { count: 0 };

  console.log("Seeding lookup tables...");
  if (existingFrequencies.length === 0) {
    console.log("Creating frequencies...");

    createdFrequencies = await prisma.frequency.createMany({
      data: [
        {
          name: "Once",
          value: FrequencyValue.ONCE,
        },
        {
          name: "Once a week",
          value: FrequencyValue.ONCE_A_WEEK,
        },
        {
          name: "Every 2 weeks",
          value: FrequencyValue.EVERY_TWO_WEEKS,
        },
        {
          name: "Once a month",
          value: FrequencyValue.ONCE_A_MONTH,
        },
      ],
    });
  }

  const existingNotificationEvents = await prisma.notificationEvent.findMany();
  let createdNotificationEvents = { count: 0 };
  if (existingNotificationEvents.length === 0) {
    console.log("Creating notification events...");

    createdNotificationEvents = await prisma.notificationEvent.createMany({
      data: [
        {
          name: "Reservation created",
        },
        {
          name: "Reservation paid",
        },
        {
          name: "Reservation confirmed",
        },
        {
          name: "Reservation cancelled",
        },
        {
          name: "Visit status changed",
        },
        {
          name: "Visit paid",
        },
        {
          name: "Visit data changed",
        },
        {
          name: "Visit cancelled",
        },
        {
          name: "Visit part cancelled",
        },
      ],
    });
  }

  console.log(`Lookup tables created`);
  console.log(`Created frequencies: ${createdFrequencies.count}`);
  console.log(
    `Created notification events: ${createdNotificationEvents.count}`,
  );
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
