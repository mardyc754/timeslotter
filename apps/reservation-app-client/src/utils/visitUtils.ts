import { paymentStatusMap, reservationStatusMap } from '@/constants/mappings';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';
import type {
  ReservationWithExtendedVisits,
  Visit,
  VisitPart,
  VisitWithEmployees
} from '@timeslotter/validation-schemas/api/reservation';

import { PaymentStatus, ReservationStatus } from '@/types/enums';

import { minutesBetween } from '@timeslotter/date-utils';

export function getVisitEmployees(visit: VisitWithEmployees) {
  const { visitParts } = visit;

  const uniqueEmployeeIds = new Set(
    visitParts.map((visitPart) => visitPart.employee.id)
  );

  return Array.from(uniqueEmployeeIds).map(
    (id) =>
      visitParts.find((visitPart) => visitPart.employee.id === id)!.employee
  );
}

export function getVisitStartEndDates(visit: Visit) {
  const visitParts = visit.visitParts;
  visitParts.sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  return {
    startDate: visitParts[0]!.startDate,
    endDate: visitParts.at(-1)!.endDate
  };
}

export function getVisitCost(visit: VisitWithEmployees) {
  // const detergentsCost = visit.detergentsCost ?? 0;

  return (
    // detergentsCost +
    visit.visitParts.reduce((acc, visitPart) => acc + visitPart.cost, 0)
  );
}

export const getCumulatedStatus = (statuses: ReservationStatus[]) => {
  if (statuses.includes(ReservationStatus.TO_BE_CONFIRMED)) {
    return ReservationStatus.TO_BE_CONFIRMED;
  }

  if (
    statuses.some((status) => status === ReservationStatus.ACTIVE) &&
    !statuses.includes(ReservationStatus.TO_BE_CONFIRMED) &&
    !statuses.includes(ReservationStatus.TO_BE_CANCELLED)
  ) {
    return ReservationStatus.ACTIVE;
  }

  if (statuses.some((status) => status === ReservationStatus.TO_BE_CANCELLED)) {
    return ReservationStatus.TO_BE_CANCELLED;
  }

  if (
    statuses.every(
      (status) =>
        status === ReservationStatus.CLOSED ||
        status === ReservationStatus.CANCELLED
    )
  ) {
    return statuses[0]!;
  }

  return ReservationStatus.UNKNOWN;
};

export const getStatusFromVisitParts = (visitParts: VisitPart[]) => {
  const statuses = visitParts.map((visitPart) => visitPart.status);

  return getCumulatedStatus(statuses);
};

export function getVisitStatusDescription(visit: VisitWithEmployees) {
  return reservationStatusMap.get(getStatusFromVisitParts(visit.visitParts));
}

export function getPaymentStatusDescription(visit: VisitWithEmployees) {
  return visit.payment
    ? paymentStatusMap.get(visit.payment.status)
    : paymentStatusMap.get(PaymentStatus.UNKNOWN);
}

export function getPaymentStatus(visit: VisitWithEmployees) {
  return visit.payment ? visit.payment.status : PaymentStatus.UNKNOWN;
}

export function getVisitPartStatusDescription(visitPart: VisitPart) {
  return reservationStatusMap.get(visitPart.status);
}

export const getEmployeeStatusFromVisit = (
  visit: VisitWithEmployees,
  employeeId: Employee['id']
) => {
  const employeeVisitParts = visit.visitParts.filter(
    (visitPart) => visitPart.employee.id === employeeId
  );

  return getStatusFromVisitParts(employeeVisitParts);
};

export const getVisitEmployeesWithStatuses = (visit: VisitWithEmployees) => {
  const employees = getVisitEmployees(visit);

  return employees.map((employee) => ({
    ...employee,
    status: getEmployeeStatusFromVisit(visit, employee.id)
  }));
};

export const getVisitDuration = (visit: VisitWithEmployees) => {
  const { startDate, endDate } = getVisitStartEndDates(visit);

  return minutesBetween(endDate, startDate);
};

export const getServicesWithNumberOfUnitsFromReservation = (
  data: ReservationWithExtendedVisits
) => {
  const { visits, services } = data;
  const visit = visits[0]!;
  const servicesForVisit = Array.from(
    new Set(visit.visitParts.map((visitPart) => visitPart.serviceId))
  );

  return servicesForVisit.map((serviceId) => {
    const service = services.find((service) => service.id === serviceId)!;

    return {
      id: service.id,
      numberOfUnits: visit.visitParts
        .filter((visitPart) => visitPart.serviceId === serviceId)
        .reduce((acc, visitPart) => acc + visitPart.numberOfUnits, 0)
    };
  });
};
