import { PrismaClient } from "../prisma/generated/prisma-admin";
import cleanState from "../color-palettes/clean-state.json";
import modernMinimal from "../color-palettes/modern-minimal.json";
import oceanBreeze from "../color-palettes/ocean-breeze.json";
import tangerine from "../color-palettes/tangerine.json";
import vintagePaper from "../color-palettes/vintage-paper.json";

const prisma = new PrismaClient();
async function main() {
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
  const existingThemePalettes = await prisma.themePalette.findMany();
  let createdThemePalettes = { count: 0 };
  if (existingThemePalettes.length === 0) {
    console.log("Creating notification events...");
    createdThemePalettes = await prisma.themePalette.createMany({
      data: [
        {
          name: "Clean State",
          data: cleanState,
        },
        {
          name: "Modern Minimal",
          data: modernMinimal,
        },
        {
          name: "Ocean Breeze",
          data: oceanBreeze,
        },
        {
          name: "Tangerine",
          data: tangerine,
        },
        {
          name: "Vintage Paper",
          data: vintagePaper,
        },
      ],
    });
  }
  console.log(`Lookup tables created`);
  console.log(
    `Created notification events: ${createdNotificationEvents.count}`,
  );
  console.log(`Created theme palettes: ${createdThemePalettes.count}`);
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
