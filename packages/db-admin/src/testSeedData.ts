import * as bcrypt from "bcryptjs";
import { Manager, ThemePalette } from "../prisma/generated/prisma-admin";
import { encrypt } from "@timeslotter/cryptography";

export const exampleAdminSeed = {
  getManagers: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);
    return [
      {
        email: "anna.fryzjer@example.com",
        firstName: "Anna",
        lastName: "Fryzjer",
        password: hashedPassword,
        phone: "+48-600-100-200",
      },
      {
        email: "piotr.lekarz@example.com",
        firstName: "Piotr",
        lastName: "Lekarz",
        password: hashedPassword,
        phone: "+48-600-200-300",
      },
      // {
      //   email: "magda.stomatolog@example.com",
      //   firstName: "Magda",
      //   lastName: "Stomatolog",
      //   password: hashedPassword,
      //   phone: "+48-600-300-400",
      // },
      {
        email: "robert.mechanik@example.com",
        firstName: "Robert",
        lastName: "Mechanik",
        password: hashedPassword,
        phone: "+48-600-400-500",
      },
      {
        email: "marek.hydraulik@example.com",
        firstName: "Marek",
        lastName: "Hydraulik",
        password: hashedPassword,
        phone: "+48-600-500-600",
      },
      {
        email: "magda.wojciechowska@example.com",
        firstName: "Magda",
        lastName: "Wojciechowska",
        password: hashedPassword,
        phone: "+48-200-300-400",
      },
    ];
  },

  getCompanies: (managers: Manager[], themePalettes: ThemePalette[]) => {
    return [
      {
        name: "Glamour Hair Salon",
        subdomain: "glamour-hair-salon",
        email: "contact@glamourhairsalon.com",
        phone: "+48-111-222-333",
        homepageMainTitle: "Stylish Haircuts and Color",
        homepageSubTitle: "Professional haircutting, coloring and styling",
        managerId: managers[0]!.id,
        themePaletteId: themePalettes[4]!.id,
      },
      {
        name: "Health Medical Office",
        subdomain: "health-medical-office",
        email: "contact@healthmedicaloffice.com",
        phone: "+48-222-333-444",
        homepageMainTitle: "Your family doctor",
        homepageSubTitle: "We care for the health of the whole family",
        managerId: managers[1]!.id,
        themePaletteId: themePalettes[2]!.id,
      },
      // {
      //   name: "Smile Dentistry",
      //   subdomain: "smile-dentistry",
      //   email: "contact@smiledentistry.com",
      //   phone: "+48-333-444-555",
      //   homepageMainTitle: "A healthy and beautiful smile",
      //   homepageSubTitle: "Modern dentistry for everyone",
      //   managerId: managers[2]!.id,
      //   themePaletteId: themePalettes[0]!.id,
      // },
      {
        name: "AutoFix Car Workshop",
        subdomain: "autofix-car-workshop",
        email: "contact@autofix.com",
        phone: "+48-444-555-666",
        homepageMainTitle: "Your car in good hands",
        homepageSubTitle: "Repairs, servicing and vehicle diagnostics",
        managerId: managers[2]!.id,
        themePaletteId: themePalettes[3]!.id,
      },
      {
        name: "AquaFix Plumbing Services",
        subdomain: "aquafix-plumbing-services",
        email: "contact@aquafix.com",
        phone: "+48-555-666-777",
        homepageMainTitle: "Plumbing repairs 24/7",
        homepageSubTitle: "Fast, reliable and professional",
        managerId: managers[3]!.id,
        themePaletteId: themePalettes[1]!.id,
      },
      {
        name: "Cleaning Services",
        subdomain: "cleaning-services",
        email: "contact@cleaning-services.com",
        phone: "+48-555-666-777",
        homepageMainTitle: "Professional Cleaning for Your Home and Office",
        homepageSubTitle: "Our dedicated team ensures a spotless environment",
        managerId: managers[4]!.id,
        themePaletteId: themePalettes[0]!.id,
      },
    ];
  },
  getDatabaseConfigs: (companies: { id: number; subdomain: string }[]) => {
    return companies.map((company) => ({
      companyId: company.id,
      databaseUrl: encrypt(
        `postgresql://${process.env.SKELETON_DATABASE_USER}:${process.env.SKELETON_DATABASE_PASSWORD}@${process.env.SKELETON_DATABASE_HOST}:${process.env.SKELETON_DATABASE_PORT}/tenant_${company.subdomain}`,
      ),
    }));
  },
  getBookingRules: (companies: { id: number; subdomain: string }[]) => {
    return [
      {
        companyId: companies.find((c) => c.subdomain === "glamour-hair-salon")!
          .id,
        availableSlotOffset: 30,
        workingFrom: "10:00",
        workingTo: "17:00",
        hoursWithoutFreeCancellation: 0,
        percentageToPayOnCancellation: 0,
        addressRequired: false,
        maximumBookingDaysAhead: 90,
        minGapBetweenVisits: 0,
        changed: false,
        freeWeekdays: [0, 1],
      },
      {
        companyId: companies.find(
          (c) => c.subdomain === "health-medical-office",
        )!.id,
        availableSlotOffset: 60,
        workingFrom: "08:00",
        workingTo: "16:00",
        hoursWithoutFreeCancellation: 24,
        percentageToPayOnCancellation: 80,
        addressRequired: false,
        maximumBookingDaysAhead: 180,
        minGapBetweenVisits: 0,
        changed: false,
        freeWeekdays: [0, 6],
      },
      // {
      //   companyId: companies.find((c) => c.subdomain === "stomatolog")!.id,
      //   availableSlotOffset: 20,
      //   workingFrom: "10:00",
      //   workingTo: "18:00",
      //   hoursWithoutFreeCancellation: 48,
      //   percentageToPayOnCancellation: 75,
      //   addressRequired: false,
      //   maximumBookingDaysAhead: 120,
      //   minGapBetweenVisits: 20,
      //   changed: false,
      //   freeWeekdays: [0, 6],
      // },
      {
        companyId: companies.find(
          (c) => c.subdomain === "autofix-car-workshop",
        )!.id,
        availableSlotOffset: 30,
        workingFrom: "08:00",
        workingTo: "17:00",
        hoursWithoutFreeCancellation: 0,
        percentageToPayOnCancellation: 0,
        addressRequired: false,
        maximumBookingDaysAhead: 60,
        minGapBetweenVisits: 0,
        changed: false,
        freeWeekdays: [0],
      },
      {
        companyId: companies.find(
          (c) => c.subdomain === "aquafix-plumbing-services",
        )!.id,
        availableSlotOffset: 60,
        workingFrom: "07:00",
        workingTo: "20:00",
        hoursWithoutFreeCancellation: 0,
        percentageToPayOnCancellation: 0,
        addressRequired: true,
        maximumBookingDaysAhead: 30,
        minGapBetweenVisits: 30,
        changed: false,
        freeWeekdays: [],
      },
      {
        companyId: companies.find((c) => c.subdomain === "cleaning-services")!
          .id,
        availableSlotOffset: 30,
        workingFrom: "08:00",
        workingTo: "19:00",
        hoursWithoutFreeCancellation: 24,
        percentageToPayOnCancellation: 50,
        addressRequired: true,
        maximumBookingDaysAhead: 180,
        minGapBetweenVisits: 30,
        changed: false,
        freeWeekdays: [0, 6],
      },
    ];
  },
  getCompanyAddresses: (companies: { id: number; subdomain: string }[]) => {
    return [
      {
        companyId: companies.find((c) => c.subdomain === "glamour-hair-salon")!
          .id,
        street: "ul. Kwiatowa",
        houseNumber: "12",
        postCode: "02-583",
        city: "Warszawa",
      },
      {
        companyId: companies.find(
          (c) => c.subdomain === "health-medical-office",
        )!.id,
        street: "ul. Zdrowia",
        houseNumber: "5A",
        postCode: "30-133",
        city: "Kraków",
      },
      // {
      //   companyId: companies.find((c) => c.subdomain === "stomatolog")!.id,
      //   street: "ul. Uśmiechu",
      //   houseNumber: "20B",
      //   postCode: "80-017",
      //   city: "Gdańsk",
      // },
      {
        companyId: companies.find(
          (c) => c.subdomain === "autofix-car-workshop",
        )!.id,
        street: "ul. Motoryzacyjna",
        houseNumber: "8",
        postCode: "61-298",
        city: "Poznań",
      },
      {
        companyId: companies.find(
          (c) => c.subdomain === "aquafix-plumbing-services",
        )!.id,
        street: "ul. Wodna",
        houseNumber: "15",
        postCode: "92-412",
        city: "Łódź",
      },
      {
        companyId: companies.find((c) => c.subdomain === "cleaning-services")!
          .id,
        street: "ul. Czysta",
        houseNumber: "20B",
        postCode: "80-017",
        city: "Gdańsk",
      },
    ];
  },
};
