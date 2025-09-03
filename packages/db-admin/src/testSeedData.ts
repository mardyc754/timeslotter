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
    ];
  },

  getCompanies: (managers: Manager[], themePalettes: ThemePalette[]) => {
    return [
      {
        name: "Salon Fryzjerski Glamour",
        subdomain: "fryzjer",
        email: "kontakt@salonfryzjerski.pl",
        phone: "+48-111-222-333",
        homepageMainTitle: "Twoje włosy - nasza pasja",
        homepageSubTitle: "Profesjonalne strzyżenie, koloryzacja i stylizacja",
        managerId: managers[0]!.id,
        themePaletteId: themePalettes[0]!.id,
      },
      {
        name: "Gabinet Lekarski Zdrowie",
        subdomain: "lekarz",
        email: "kontakt@gabinetlekarza.pl",
        phone: "+48-222-333-444",
        homepageMainTitle: "Twój lekarz rodzinny",
        homepageSubTitle: "Dbamy o zdrowie całej rodziny",
        managerId: managers[1]!.id,
        themePaletteId: themePalettes[1]!.id,
      },
      // {
      //   name: "Stomatologia Uśmiech",
      //   subdomain: "stomatolog",
      //   email: "kontakt@stomatologia.pl",
      //   phone: "+48-333-444-555",
      //   homepageMainTitle: "Zdrowy i piękny uśmiech",
      //   homepageSubTitle: "Nowoczesna stomatologia dla każdego",
      //   managerId: managers[2]!.id,
      //   themePaletteId: themePalettes[2]!.id,
      // },
      {
        name: "Warsztat Samochodowy AutoFix",
        subdomain: "mechanik",
        email: "kontakt@autofix.pl",
        phone: "+48-444-555-666",
        homepageMainTitle: "Twój samochód w dobrych rękach",
        homepageSubTitle: "Naprawy, serwis i diagnostyka pojazdów",
        managerId: managers[2]!.id,
        themePaletteId: themePalettes[2]!.id,
      },
      {
        name: "Usługi Hydrauliczne AquaFix",
        subdomain: "hydraulik",
        email: "kontakt@aquafix.pl",
        phone: "+48-555-666-777",
        homepageMainTitle: "Naprawy hydrauliczne 24/7",
        homepageSubTitle: "Szybko, solidnie i fachowo",
        managerId: managers[3]!.id,
        themePaletteId: themePalettes[3]!.id,
      },
    ];
  },
  getDatabaseConfigs: (companies: { id: number; subdomain: string }[]) => {
    return companies.map((company) => ({
      companyId: company.id,
      databaseUrl: encrypt(
        `postgresql://user2:password2@localhost:5434/tenant_${company.subdomain}`,
      ),
    }));
  },
  getBookingRules: (companies: { id: number; subdomain: string }[]) => {
    return [
      {
        companyId: companies.find((c) => c.subdomain === "fryzjer")!.id,
        availableSlotOffset: 15,
        workingFrom: "09:00",
        workingTo: "19:00",
        hoursWithoutFreeCancellation: 12,
        percentageToPayOnCancellation: 20,
        addressRequired: false,
        maximumBookingDaysAhead: 90,
        minGapBetweenVisits: 15,
        changed: false,
        freeWeekdays: [0, 1],
      },
      {
        companyId: companies.find((c) => c.subdomain === "lekarz")!.id,
        availableSlotOffset: 30,
        workingFrom: "08:00",
        workingTo: "16:00",
        hoursWithoutFreeCancellation: 24,
        percentageToPayOnCancellation: 50,
        addressRequired: false,
        maximumBookingDaysAhead: 180,
        minGapBetweenVisits: 30,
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
        companyId: companies.find((c) => c.subdomain === "mechanik")!.id,
        availableSlotOffset: 30,
        workingFrom: "07:00",
        workingTo: "17:00",
        hoursWithoutFreeCancellation: 24,
        percentageToPayOnCancellation: 40,
        addressRequired: false,
        maximumBookingDaysAhead: 60,
        minGapBetweenVisits: 60,
        changed: false,
        freeWeekdays: [0],
      },
      {
        companyId: companies.find((c) => c.subdomain === "hydraulik")!.id,
        availableSlotOffset: 60,
        workingFrom: "06:00",
        workingTo: "22:00",
        hoursWithoutFreeCancellation: 6,
        percentageToPayOnCancellation: 30,
        addressRequired: true,
        maximumBookingDaysAhead: 30,
        minGapBetweenVisits: 120,
        changed: false,
        freeWeekdays: [],
      },
    ];
  },
  getCompanyAddresses: (companies: { id: number; subdomain: string }[]) => {
    return [
      {
        companyId: companies.find((c) => c.subdomain === "fryzjer")!.id,
        street: "ul. Kwiatowa",
        houseNumber: "12",
        postCode: "02-583",
        city: "Warszawa",
      },
      {
        companyId: companies.find((c) => c.subdomain === "lekarz")!.id,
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
        companyId: companies.find((c) => c.subdomain === "mechanik")!.id,
        street: "ul. Motoryzacyjna",
        houseNumber: "8",
        postCode: "61-298",
        city: "Poznań",
      },
      {
        companyId: companies.find((c) => c.subdomain === "hydraulik")!.id,
        street: "ul. Wodna",
        houseNumber: "15",
        postCode: "92-412",
        city: "Łódź",
      },
    ];
  },
};
