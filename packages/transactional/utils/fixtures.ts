import { Service, VisitPart } from "./types";

export const visitPartFixtures = [
  {
    id: 1,
    startDate: new Date("2021-01-01T10:00:00"),
    endDate: new Date("2021-01-01T10:30:00"),
    numberOfUnits: 1,
    service: {
      id: 1,
      name: "Haircut",
      unit: {
        id: 1,
        shortName: "pcs",
        fullName: "piece",
        price: 50,
        duration: 30,
      },
    },
    // employee: {
    //   id: 1,
    //   firstName: "John",
    //   lastName: "Doe",
    //   email: "test@example.com",
    //   companyId: 1,
    // },
  },
  {
    id: 2,
    startDate: new Date("2021-01-01T10:30:00"),
    endDate: new Date("2021-01-01T12:30:00"),
    numberOfUnits: 1,
    service: {
      id: 2,
      name: "Hair coloring",
      unit: {
        id: 2,
        shortName: "pcs",
        fullName: "piece",
        price: 150,
        duration: 120,
      },
    },
    // employee: {
    //   id: 1,
    //   firstName: "John",
    //   lastName: "Doe",
    //   email: "test@example.com",
    //   companyId: 1,
    // },
  },
] satisfies [VisitPart, VisitPart];

export const clientFixture = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  email: "test@example.com",
  phone: "+48123456789",
  companyId: 1,
};

export const employeeFixture = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  email: "test@example.com",
  companyId: 1,
};

export const serviceFixtures = [
  {
    id: 1,
    name: "Haircut",
    unit: {
      id: 1,
      shortName: "pcs",
      fullName: "piece",
      price: 50,
      duration: 30,
    },
  },
  {
    id: 2,
    name: "Hair coloring",
    unit: {
      id: 2,
      shortName: "pcs",
      fullName: "piece",
      price: 150,
      duration: 120,
    },
  },
] satisfies [Service, Service];

export const visitFixture = {
  id: 1,
  visitParts: visitPartFixtures,
};

export const companyDataFixture = {
  id: 1,
  name: "Test Company",
  phone: "+48123456789",
  email: "test@example.com",
  // address: "Teststreet 123, 00-000 City, Country",
};
