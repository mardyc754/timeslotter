import { Prisma, Reservation, Visit } from '@prisma/client';

export type VisitWithDetailedVisitParts = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: {
        include: {
          employee: {
            select: {
              firstName: true;
              lastName: true;
            };
          };
          service: true;
        };
      };
    };
  }>;

export type VisitWithDetailedVisitPartsAndServices = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: {
        include: {
          employee: {
            select: {
              firstName: true;
              lastName: true;
            };
          };
          service: true;
        };
      };
    };
  }>;

export type ReservationWithVisitPartsWithServices = Reservation &
  Prisma.ReservationGetPayload<{
    include: {
      visits: { include: { visitParts: { include: { service: true } } } };
    };
  }>;

export type ReservationWithDetailedVisitParts = Reservation &
  Prisma.ReservationGetPayload<{
    include: {
      visits: {
        include: {
          visitParts: {
            include: {
              service: true;
              employee: {
                select: {
                  firstName: true;
                  lastName: true;
                  email: true;
                };
              };
            };
          };
        };
      };
    };
  }>;

export type VisitWithVisitPartsWithServices = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: { include: { service: true } };
    };
  }>;

export type VisitWithVisitPartsWithEmployeeEmail = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: {
        include: {
          service: true;
          employee: {
            select: { email: true };
          };
        };
      };
    };
  }>;

export type VisitPartWithService = Prisma.VisitPartGetPayload<{
  include: { service: true };
}>;
