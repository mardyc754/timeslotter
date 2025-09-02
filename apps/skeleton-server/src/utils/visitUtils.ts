// import { reservationStatusMap } from '@/constants/mappings';
// import type { Employee } from '@timeslotter/validation-schemas/api/employee';
// import type {
//   ReservationWithExtendedVisits,
//   Visit,
//   VisitPart,
//   VisitWithEmployees
// } from '@timeslotter/validation-schemas/api/reservation';
// import { Status } from '@/types/enums';
import {
  NotificationVisit,
  VisitPartWithService
} from '@/tenancy/prisma/prismaTypes';
import { minutesBetween } from '@timeslotter/date-utils';
import {
  type Employee,
  type Service,
  Status,
  type Visit,
  type VisitPart
} from '@timeslotter/db-reservation-app';

// export function getVisitEmployees(visitParts: ) {
//   const uniqueEmployeeIds = new Set(
//     visitParts.map((visitPart) => visitPart.employee.id)
//   );

//   return Array.from(uniqueEmployeeIds).map(
//     (id) =>
//       visitParts.find((visitPart) => visitPart.employee.id === id)!.employee
//   );
// }

export const reservationStatusMap = new Map([
  [Status.TO_BE_CONFIRMED, 'To be confirmed'],
  [Status.ACTIVE, 'Active'],
  [Status.CLOSED, 'Closed'],
  [Status.TO_BE_CANCELLED, 'To be cancelled'],
  [Status.CANCELLED, 'Cancelled'],
  ['Unknown', 'Unknown']
]);

export function getVisitStartEndDates(visitParts: VisitPart[]) {
  visitParts.sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  return {
    startDate: visitParts[0]!.startDate,
    endDate: visitParts.at(-1)!.endDate
  };
}

export function getVisitCost(visit: Visit, visitParts: VisitPart[]) {
  // const detergentsCost = visit.detergentsCost.toNumber() ?? 0;

  return (
    // detergentsCost +
    visitParts.reduce((acc, visitPart) => acc + visitPart.cost.toNumber(), 0)
  );
}

export const getCumulatedStatus = (statuses: Status[]): Status => {
  if (statuses.includes(Status.TO_BE_CONFIRMED)) {
    return Status.TO_BE_CONFIRMED;
  }

  if (
    statuses.some((status) => status === Status.ACTIVE) &&
    !statuses.includes(Status.TO_BE_CONFIRMED) &&
    !statuses.includes(Status.TO_BE_CANCELLED)
  ) {
    return Status.ACTIVE;
  }

  if (statuses.some((status) => status === Status.TO_BE_CANCELLED)) {
    return Status.TO_BE_CANCELLED;
  }

  if (
    statuses.every(
      (status) => status === Status.CLOSED || status === Status.CANCELLED
    )
  ) {
    return statuses[0]!;
  }

  return Status.TO_BE_CONFIRMED;
};

export const getStatusFromVisitParts = (visitParts: VisitPart[]): Status => {
  const statuses = visitParts.map((visitPart) => visitPart.status);

  return getCumulatedStatus(statuses);
};

export function getVisitStatusDescription(visitParts: VisitPart[]) {
  return reservationStatusMap.get(getStatusFromVisitParts(visitParts));
}

export function getStatusDescription(status: Status) {
  return reservationStatusMap.get(status);
}

export const getEmployeeStatusFromVisit = (
  visitParts: VisitPart[]
  // employeeId: Employee['id']
) => {
  // const employeeVisitParts = visitParts.filter(
  //   (visitPart) => visitPart.employee.id === employeeId
  // );

  // return getStatusFromVisitParts(employeeVisitParts);
  return getStatusFromVisitParts(visitParts);
};

export const getVisitEmployeesWithStatuses = (
  // visit: Visit,
  visitParts: VisitPart[],
  employees: Employee[]
) => {
  return employees.map((employee) => ({
    employee: employee,
    status: getEmployeeStatusFromVisit(visitParts)
  }));
};

export const getVisitDuration = (visitParts: VisitPart[]) => {
  const { startDate, endDate } = getVisitStartEndDates(visitParts);

  return minutesBetween(endDate, startDate);
};

export const getServicesWithNumberOfUnitsFromReservation = (
  visitParts: VisitPart[], // from first visit
  services: Service[]
) => {
  // const { visits, services } = data;
  // const visit = visits[0]!;
  const servicesForVisit = Array.from(
    new Set(visitParts.map((visitPart) => visitPart.serviceId))
  );

  return servicesForVisit.map((serviceId) => {
    const service = services.find((service) => service.id === serviceId)!;

    return {
      id: service.id,
      numberOfUnits: visitParts
        .filter((visitPart) => visitPart.serviceId === serviceId)
        .reduce((acc, visitPart) => acc + visitPart.numberOfUnits, 0)
    };
  });
};

export function convertPriceToNumberFromVisit(visit: NotificationVisit) {
  return {
    ...visit,
    paymentStatus: visit.payment?.status,
    status: getStatusFromVisitParts(visit.visitParts),
    visitParts: visit.visitParts.map(convertPriceToNumberFromVisitPart)
  };
}

export function convertPriceToNumberFromVisitPart(
  visitPart: VisitPartWithService
) {
  // this is ugly, but this is made to prevent the decimal price being passed as an object
  return {
    ...visitPart,
    service: {
      ...visitPart.service,
      unit: visitPart.service.unit
        ? {
            ...visitPart.service.unit,
            price: visitPart.service.unit.price.toNumber()
          }
        : null
    }
  };
}
