import * as bcrypt from "bcryptjs";
import {
  Employee,
  Frequency,
  ServiceExtraRequirement,
} from "../prisma/generated/prisma";

export const exampleCompanyDbSeed = {
  serviceExtraRequirements: [
    {
      name: "Extra towels",
      price: 5,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Small towel",
            unitPrice: 5,
          },
        ],
      },
    },
    {
      name: "Late check-out",
      price: 10,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Late check-out",
            unitPrice: 10,
          },
        ],
      },
    },
    {
      name: "Breakfast in bed",
      price: 15,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Breakfast in bed",
            unitPrice: 15,
          },
        ],
      },
    },
  ],
  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        phone: "123-456-7890",
        password: hashedPassword,
      },
      {
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.smith@example.com",
        phone: "123-456-7890",
        password: hashedPassword,
      },
      {
        firstName: "Alice",
        lastName: "Johnson",
        email: "alice.johnson@example.com",
        phone: "123-456-7890",
        password: hashedPassword,
      },
    ];
  },
  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "Room Service",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: true,
      frequencies: {
        connect: [{ id: createdFrequencies[0]!.id }],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "hr",
          fullName: "hour",
          price: 10,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 10,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Laundry Service",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: true,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "kg",
          fullName: "kilogram",
          price: 5,
          duration: 30,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 5,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Breakfast Service",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: 0,
      orderedInUnits: true,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "set",
          fullName: "set",
          price: 15,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 15,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
  ],
  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Wojciech",
        lastName: "Kowalski",
        email: "wojciech.kowalski@example.com",
        phone: "123-456-7890",
        password: hashedPassword,
      },
      {
        firstName: "Jan",
        lastName: "Nowak",
        email: "jan.nowak@example.com",
        phone: "987-654-3210",
        password: hashedPassword,
      },
      {
        firstName: "Anna",
        lastName: "Nowak",
        email: "anna.nowak@example.com",
        phone: "456-789-0123",
        password: hashedPassword,
      },
      {
        firstName: "Pawel",
        lastName: "Kowalski",
        email: "pawel.kowalski@example.com",
        phone: "321-654-0987",
        password: hashedPassword,
      },
    ];
  },
  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 3,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[0]!.id,
        rating: 2,
      },
    ];
  },
};

export const hairSalonDbSeed = {
  serviceExtraRequirements: [
    {
      name: "Extra hair protection",
      price: 20,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Extra hair protection",
            unitPrice: 20,
          },
        ],
      },
    },
    {
      name: "Long hair",
      price: 40,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Long hair",
            unitPrice: 40,
          },
        ],
      },
    },
    {
      name: "Keratin mask",
      price: 30,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Keratin mask",
            unitPrice: 30,
          },
        ],
      },
    },
  ],

  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Katarzyna",
        lastName: "Nowak",
        email: "kasia.nowak@salon.pl",
        phone: "111-222-333",
        password: hashedPassword,
      },
      {
        firstName: "Michał",
        lastName: "Wiśniewski",
        email: "michal.wisniewski@salon.pl",
        phone: "444-555-666",
        password: hashedPassword,
      },
      {
        firstName: "Agnieszka",
        lastName: "Kowalczyk",
        email: "agnieszka.kowalczyk@salon.pl",
        phone: "777-888-999",
        password: hashedPassword,
      },
    ];
  },

  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "Haircut",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [{ id: createdFrequencies[0]!.id }],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[0]!.id }],
      },
      unit: {
        create: {
          shortName: "cut",
          fullName: "haircut",
          price: 80,
          duration: 45,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 80,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Hair coloring",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[2]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "color",
          fullName: "coloring",
          price: 200,
          duration: 120,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 200,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Hair styling",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "style",
          fullName: "styling session",
          price: 120,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 120,
          },
        ],
      },
      employees: {
        connect: employees.map((employee) => ({ id: employee.id })),
      },
    },
  ],

  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Monika",
        lastName: "Lewandowska",
        email: "monika.lewandowska@example.com",
        phone: "600-100-200",
        password: hashedPassword,
      },
      {
        firstName: "Tomasz",
        lastName: "Kamiński",
        email: "tomasz.kaminski@example.com",
        phone: "600-200-300",
        password: hashedPassword,
      },
      {
        firstName: "Joanna",
        lastName: "Wiśniewska",
        email: "joanna.wisniewska@example.com",
        phone: "600-300-400",
        password: hashedPassword,
      },
      {
        firstName: "Adam",
        lastName: "Kaczmarek",
        email: "adam.kaczmarek@example.com",
        phone: "600-400-500",
        password: hashedPassword,
      },
    ];
  },

  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 5,
      },
      {
        clientId: clients[3]!.id,
        employeeId: employees[0]!.id,
        rating: 3,
      },
    ];
  },
};

export const medicalOfficeDbSeed = {
  serviceExtraRequirements: [
    {
      name: "Blood test",
      price: 50,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Basic blood test",
            unitPrice: 50,
          },
        ],
      },
    },
    {
      name: "ECG",
      price: 100,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Electrocardiogram",
            unitPrice: 100,
          },
        ],
      },
    },
    {
      name: "Ultrasound",
      price: 150,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Basic ultrasound",
            unitPrice: 150,
          },
        ],
      },
    },
  ],

  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Piotr",
        lastName: "Zieliński",
        email: "piotr.zielinski@clinic.pl",
        phone: "111-111-111",
        password: hashedPassword,
      },
      {
        firstName: "Maria",
        lastName: "Wójcik",
        email: "maria.wojcik@clinic.pl",
        phone: "222-222-222",
        password: hashedPassword,
      },
      {
        firstName: "Andrzej",
        lastName: "Krawczyk",
        email: "andrzej.krawczyk@clinic.pl",
        phone: "333-333-333",
        password: hashedPassword,
      },
    ];
  },

  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "General consultation",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [{ id: createdFrequencies[0]!.id }],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[0]!.id }],
      },
      unit: {
        create: {
          shortName: "visit",
          fullName: "consultation visit",
          price: 150,
          duration: 30,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 150,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Specialist consultation",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[1]!.id },
          { id: serviceExtraRequirements[2]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "spec",
          fullName: "specialist visit",
          price: 250,
          duration: 45,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 250,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Follow-up visit",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "follow",
          fullName: "follow-up consultation",
          price: 100,
          duration: 20,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 100,
          },
        ],
      },
      employees: {
        connect: employees.map((employee) => ({ id: employee.id })),
      },
    },
  ],

  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Aleksandra",
        lastName: "Majewska",
        email: "aleksandra.majewska@example.com",
        phone: "600-111-222",
        password: hashedPassword,
      },
      {
        firstName: "Krzysztof",
        lastName: "Dąbrowski",
        email: "krzysztof.dabrowski@example.com",
        phone: "600-222-333",
        password: hashedPassword,
      },
      {
        firstName: "Natalia",
        lastName: "Pawlak",
        email: "natalia.pawlak@example.com",
        phone: "600-333-444",
        password: hashedPassword,
      },
      {
        firstName: "Mateusz",
        lastName: "Jankowski",
        email: "mateusz.jankowski@example.com",
        phone: "600-444-555",
        password: hashedPassword,
      },
    ];
  },
  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 5,
      },
      {
        clientId: clients[3]!.id,
        employeeId: employees[0]!.id,
        rating: 3,
      },
    ];
  },
};

export const dentalClinicDbSeed = {
  serviceExtraRequirements: [
    {
      name: "X-ray",
      price: 80,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Dental X-ray",
            unitPrice: 80,
          },
        ],
      },
    },
    {
      name: "Anesthesia",
      price: 100,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Local anesthesia",
            unitPrice: 100,
          },
        ],
      },
    },
    {
      name: "Fluoride treatment",
      price: 60,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Fluoride protection",
            unitPrice: 60,
          },
        ],
      },
    },
  ],

  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);
    return [
      {
        firstName: "Ewa",
        lastName: "Dent",
        email: "ewa.dent@dental.pl",
        phone: "111-555-111",
        password: hashedPassword,
      },
      {
        firstName: "Paweł",
        lastName: "Molar",
        email: "pawel.molar@dental.pl",
        phone: "222-555-222",
        password: hashedPassword,
      },
      {
        firstName: "Karolina",
        lastName: "Smile",
        email: "karolina.smile@dental.pl",
        phone: "333-555-333",
        password: hashedPassword,
      },
    ];
  },
  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "Dental check-up",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [{ id: createdFrequencies[0]!.id }],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[0]!.id }],
      },
      unit: {
        create: {
          shortName: "visit",
          fullName: "dental check-up",
          price: 120,
          duration: 30,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 120,
          },
        ],
      },
      employees: {
        connect: employees.map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Root canal treatment",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "rc",
          fullName: "root canal treatment",
          price: 500,
          duration: 90,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 500,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Teeth cleaning",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[2]!.id }],
      },
      unit: {
        create: {
          shortName: "clean",
          fullName: "teeth cleaning",
          price: 200,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 200,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
  ],

  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);
    return [
      {
        firstName: "Zofia",
        lastName: "Biała",
        email: "zofia.biała@example.com",
        phone: "600-555-111",
        password: hashedPassword,
      },
      {
        firstName: "Marek",
        lastName: "Kowal",
        email: "marek.kowal@example.com",
        phone: "600-555-222",
        password: hashedPassword,
      },
      {
        firstName: "Patrycja",
        lastName: "Nowicka",
        email: "patrycja.nowicka@example.com",
        phone: "600-555-333",
        password: hashedPassword,
      },
      {
        firstName: "Łukasz",
        lastName: "Czarny",
        email: "lukasz.czarny@example.com",
        phone: "600-555-444",
        password: hashedPassword,
      },
    ];
  },
  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 5,
      },
      {
        clientId: clients[3]!.id,
        employeeId: employees[0]!.id,
        rating: 3,
      },
    ];
  },
};

export const carWorkshopDbSeed = {
  serviceExtraRequirements: [
    {
      name: "Oil change",
      price: 150,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Synthetic oil",
            unitPrice: 150,
          },
        ],
      },
    },
    {
      name: "Wheel alignment",
      price: 200,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "4-wheel alignment",
            unitPrice: 200,
          },
        ],
      },
    },
    {
      name: "Car wash",
      price: 80,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Exterior & interior wash",
            unitPrice: 80,
          },
        ],
      },
    },
  ],

  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Robert",
        lastName: "Mechanik",
        email: "robert.mechanik@example.com",
        phone: "111-444-111",
        password: hashedPassword,
      },
      {
        firstName: "Krzysztof",
        lastName: "Silnik",
        email: "krzysztof.silnik@example.com",
        phone: "222-444-222",
        password: hashedPassword,
      },
      {
        firstName: "Dawid",
        lastName: "Koło",
        email: "dawid.kolo@example.com",
        phone: "333-444-333",
        password: hashedPassword,
      },
    ];
  },

  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "Basic inspection",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [{ id: createdFrequencies[0]!.id }],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[2]!.id }],
      },
      unit: {
        create: {
          shortName: "insp",
          fullName: "inspection",
          price: 250,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 250,
          },
        ],
      },
      employees: {
        connect: employees.map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Engine repair",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "eng",
          fullName: "engine repair",
          price: 1200,
          duration: 240,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 1200,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Tire replacement",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[1]!.id }],
      },
      unit: {
        create: {
          shortName: "tire",
          fullName: "tire replacement",
          price: 100,
          duration: 30,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 100,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
  ],

  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Jan",
        lastName: "Kierowca",
        email: "jan.kierowca@example.com",
        phone: "600-700-111",
        password: hashedPassword,
      },
      {
        firstName: "Magda",
        lastName: "Droga",
        email: "magda.droga@example.com",
        phone: "600-700-222",
        password: hashedPassword,
      },
      {
        firstName: "Tomasz",
        lastName: "Auto",
        email: "tomasz.auto@example.com",
        phone: "600-700-333",
        password: hashedPassword,
      },
      {
        firstName: "Karolina",
        lastName: "Szybka",
        email: "karolina.szybka@example.com",
        phone: "600-700-444",
        password: hashedPassword,
      },
    ];
  },

  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 5,
      },
      {
        clientId: clients[3]!.id,
        employeeId: employees[0]!.id,
        rating: 3,
      },
    ];
  },
};

export const plumberDbSeed = {
  serviceExtraRequirements: [
    {
      name: "Travel outside the city",
      price: 50,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Up to 20 km",
            unitPrice: 50,
          },
        ],
      },
    },
    {
      name: "Emergency service (24/7)",
      price: 150,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Emergency call-out",
            unitPrice: 150,
          },
        ],
      },
    },
    {
      name: "Additional materials",
      price: 100,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Seals and small parts",
            unitPrice: 100,
          },
        ],
      },
    },
  ],

  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Marek",
        lastName: "Nowak",
        email: "marek.nowak@aquafix.pl",
        phone: "600-111-222",
        password: hashedPassword,
      },
      {
        firstName: "Tomasz",
        lastName: "Kowalski",
        email: "tomasz.kowalski@aquafix.pl",
        phone: "600-222-333",
        password: hashedPassword,
      },
      {
        firstName: "Krzysztof",
        lastName: "Wiśniewski",
        email: "krzysztof.wisniewski@aquafix.pl",
        phone: "600-333-444",
        password: hashedPassword,
      },
    ];
  },

  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "Leaking faucet repair",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: undefined,
      orderedInUnits: false,
      frequencies: {
        connect: [{ id: createdFrequencies[0]!.id }],
      },
      serviceExtraRequirements: {
        connect: [{ id: serviceExtraRequirements[2]!.id }],
      },
      unit: {
        create: {
          shortName: "job",
          fullName: "service",
          price: 120,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 120,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Pipe replacement",
      isPrimary: false,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: 200,
      orderedInUnits: true,
      frequencies: {
        connect: createdFrequencies.map((f) => ({ id: f.id })),
      },
      unit: {
        create: {
          shortName: "m",
          fullName: "meter",
          price: 80,
          duration: 90,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 80,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Plumbing emergency repair",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 1,
      minCostIfPrimary: 200,
      orderedInUnits: true,
      frequencies: {
        connect: createdFrequencies.map((f) => ({ id: f.id })),
      },
      unit: {
        create: {
          shortName: "h",
          fullName: "hour",
          price: 200,
          duration: 60,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 200,
          },
        ],
      },
      employees: {
        connect: employees.map((employee) => ({ id: employee.id })),
      },
    },
  ],

  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Adam",
        lastName: "Nowak",
        email: "adam.nowak@example.com",
        phone: "501-111-222",
        password: hashedPassword,
      },
      {
        firstName: "Ewa",
        lastName: "Kowalczyk",
        email: "ewa.kowalczyk@example.com",
        phone: "502-222-333",
        password: hashedPassword,
      },
      {
        firstName: "Paweł",
        lastName: "Wiśniewski",
        email: "pawel.wisniewski@example.com",
        phone: "503-333-444",
        password: hashedPassword,
      },
      {
        firstName: "Karolina",
        lastName: "Lewandowska",
        email: "karolina.lewandowska@example.com",
        phone: "504-444-555",
        password: hashedPassword,
      },
    ];
  },

  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 5,
      },
      {
        clientId: clients[3]!.id,
        employeeId: employees[0]!.id,
        rating: 3,
      },
    ];
  },
};

export const cleaningCompanyDbSeed = {
  serviceExtraRequirements: [
    {
      name: "Include detergents",
      price: 20,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Include detergents",
            unitPrice: 20,
          },
        ],
      },
    },
    {
      name: "Door opening",
      price: undefined,
      serviceExtraRequirementPrices: {
        create: [
          {
            name: "Door opening",
            unitPrice: undefined,
          },
        ],
      },
    },
  ],

  getEmployees: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Katarzyna",
        lastName: "Nowak",
        email: "kasia.nowak@cleaning-services.pl",
        phone: "111-222-333",
        password: hashedPassword,
      },
      {
        firstName: "Wojciech",
        lastName: "Wiśniewski",
        email: "wojciech.wisniewski@cleaning-services.pl",
        phone: "444-555-666",
        password: hashedPassword,
      },
      {
        firstName: "Agnieszka",
        lastName: "Kowalczyk",
        email: "agnieszka.kowalczyk@cleaning-services.pl",
        phone: "777-888-999",
        password: hashedPassword,
      },
    ];
  },

  getServices: (
    createdFrequencies: Frequency[],
    serviceExtraRequirements: ServiceExtraRequirement[],
    employees: Employee[],
  ) => [
    {
      name: "Home cleaning",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 30,
      minCostIfPrimary: undefined,
      orderedInUnits: true,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[1]!.id },
          { id: createdFrequencies[2]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "m2",
          fullName: "Square meter",
          price: 5,
          duration: 6,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 6,
          },
        ],
      },
      employees: {
        connect: employees.slice(0, 2).map((employee) => ({ id: employee.id })),
      },
    },
    {
      name: "Window cleaning",
      isPrimary: true,
      minNumberOfUnitsIfPrimary: 5,
      minCostIfPrimary: undefined,
      orderedInUnits: true,
      frequencies: {
        connect: [
          { id: createdFrequencies[0]!.id },
          { id: createdFrequencies[3]!.id },
        ],
      },
      serviceExtraRequirements: {
        connect: [
          { id: serviceExtraRequirements[0]!.id },
          { id: serviceExtraRequirements[1]!.id },
        ],
      },
      unit: {
        create: {
          shortName: "window",
          fullName: "Window",
          price: 50,
          duration: 30,
        },
      },
      servicePrices: {
        create: [
          {
            unitPrice: 50,
          },
        ],
      },
      employees: {
        connect: employees.slice(1, 3).map((employee) => ({ id: employee.id })),
      },
    },
  ],
  getClients: async () => {
    const hashedPassword = await bcrypt.hash("qwertyuiop", 8);

    return [
      {
        firstName: "Monika",
        lastName: "Lewandowska",
        email: "monika.lewandowska@example.com",
        phone: "600-100-200",
        password: hashedPassword,
      },
      {
        firstName: "Tomasz",
        lastName: "Kamiński",
        email: "tomasz.kaminski@example.com",
        phone: "600-200-300",
        password: hashedPassword,
      },
      {
        firstName: "Joanna",
        lastName: "Wiśniewska",
        email: "joanna.wisniewska@example.com",
        phone: "600-300-400",
        password: hashedPassword,
      },
      {
        firstName: "Adam",
        lastName: "Kaczmarek",
        email: "adam.kaczmarek@example.com",
        phone: "600-400-500",
        password: hashedPassword,
      },
    ];
  },

  getRatings: (clients: { id: number }[], employees: { id: number }[]) => {
    return [
      {
        clientId: clients[0]!.id,
        employeeId: employees[0]!.id,
        rating: 5,
      },
      {
        clientId: clients[1]!.id,
        employeeId: employees[1]!.id,
        rating: 4,
      },
      {
        clientId: clients[2]!.id,
        employeeId: employees[2]!.id,
        rating: 5,
      },
      {
        clientId: clients[3]!.id,
        employeeId: employees[0]!.id,
        rating: 3,
      },
    ];
  },
};
