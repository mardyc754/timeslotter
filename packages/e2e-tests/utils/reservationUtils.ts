import { advanceByMinutes } from "@timeslotter/date-utils";

export function createExampleReservationBody(
  startDate: string,
  userEmail: string = "jan.kowalski@example.com",
) {
  return {
    frequency: 1,
    serviceExtraRequirements: [],
    visitParts: [
      {
        serviceId: 3,
        numberOfUnits: 1,
        startDate,
        endDate: advanceByMinutes(startDate, 45).toISOString(),
        cost: 80,
        employeeId: 1,
      },
    ],
    bookerEmail: userEmail,
    address: null,
    contactDetails: {
      firstName: "Jan",
      lastName: "Testowy",
      email: userEmail,
      phone: "+48123456789",
    },
    services: [
      {
        serviceId: 3,
        isMainServiceForReservation: true,
        unit: {
          shortName: "cut",
          fullName: "haircut",
          price: 80,
          duration: 45,
        },
        defaultPriceId: 2,
      },
    ],
    extraInfo: null,
  };
}
