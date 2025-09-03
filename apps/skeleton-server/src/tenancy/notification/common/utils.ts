import {
  ReservationWithDetailedVisitParts,
  VisitWithVisitPartsWithServices
} from '@/tenancy/prisma/prismaTypes';

export const getUniqueEmployeesFromReservation = (
  reservation: ReservationWithDetailedVisitParts
) => {
  return reservation.visits
    .flatMap((visit) => visit.visitParts.map((visitPart) => visitPart.employee))
    .filter(
      (emp, index, self) =>
        index === self.findIndex((employee) => employee.id === emp.id)
    );
};

export const getUniqueEmployeesFromVisit = (
  visit: VisitWithVisitPartsWithServices
) => {
  return visit.visitParts
    .map((visitPart) => visitPart.employee)
    .filter(
      (emp, index, self) =>
        index === self.findIndex((employee) => employee.id === emp.id)
    );
};
