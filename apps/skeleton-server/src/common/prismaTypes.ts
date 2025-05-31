import { Company, Prisma, Reservation, Visit } from '@prisma/client';

export type VisitWithDetailedVisitParts = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: {
        include: {
          employee: {
            select: {
              firstName: true;
              lastName: true;
              id: true;
              companyId: true;
              email: true;
              phone: true;
            };
          };
          service: {
            include: {
              unit: true;
            };
          };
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
          service: {
            include: {
              unit: true;
            };
          };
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
          payment: true;
          visitParts: {
            include: {
              service: {
                include: {
                  unit: true;
                };
              };
              employee: {
                select: {
                  id: true;
                  firstName: true;
                  lastName: true;
                  email: true;
                  companyId: true;
                  phone: true;
                };
              };
            };
          };
        };
      };
      client: {
        select: {
          id: true;
          email: true;
          firstName: true;
          lastName: true;
          companyId: true;
          phone: true;
        };
      };
    };
  }>;

export type VisitWithVisitPartsWithServices = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: {
        include: {
          service: {
            include: {
              unit: true;
            };
          };
          employee: {
            select: {
              id: true;
              email: true;
              firstName: true;
              lastName: true;
              companyId: true;
              phone: true;
            };
          };
        };
      };
    };
  }>;

export type NotificationVisit = Visit &
  Prisma.VisitGetPayload<{
    include: {
      payment: {
        select: {
          status: true;
        };
      };
      visitParts: {
        include: {
          service: {
            include: {
              unit: true;
            };
          };
          employee: {
            select: {
              id: true;
              email: true;
              firstName: true;
              lastName: true;
              companyId: true;
              phone: true;
            };
          };
        };
      };
    };
  }>;

export type VisitWithVisitPartsWithEmployeeEmail = Visit &
  Prisma.VisitGetPayload<{
    include: {
      visitParts: {
        include: {
          service: true;
          employee: {
            select: {
              id: true;
              email: true;
              firstName: true;
              lastName: true;
              companyId: true;
            };
          };
        };
      };
    };
  }>;

export type VisitPartWithService = Prisma.VisitPartGetPayload<{
  include: {
    service: {
      include: {
        unit: true;
      };
    };
    employee: {
      select: {
        id: true;
        email: true;
        firstName: true;
        lastName: true;
        companyId: true;
        phone: true;
      };
    };
  };
}>;

export type EmployeeBasicData = Prisma.EmployeeGetPayload<{
  select: {
    id: true;
    // firstName: true;
    // lastName: true;
    email: true;
    companyId: true;
  };
}>;

export type ClientBasicData = Prisma.ClientGetPayload<{
  select: {
    id: true;
    email: true;
    companyId: true;
  };
}>;

export type CompanyWithEmailServerConfig = Company &
  Prisma.CompanyGetPayload<{
    include: { emailServerConfig: true };
  }>;

export type VisitWithReservationAndVisitParts = Visit &
  Prisma.VisitGetPayload<{
    include: {
      reservation: {
        include: {
          client: true;
        };
      };
      visitParts: {
        include: {
          employee: {
            select: {
              id: true;
              email: true;
              firstName: true;
              lastName: true;
              companyId: true;
            };
          };
          service: true;
        };
      };
    };
  }>;

export type ClientData = Prisma.ClientGetPayload<{
  select: {
    id: true;
    email: true;
    firstName: true;
    lastName: true;
    phone: true;
    companyId: true;
  };
}>;

export type ClientWithCompany = Prisma.ClientGetPayload<{
  select: {
    id: true;
    email: true;
    companyId: true;
    firstName: true;
    lastName: true;
    company: {
      select: {
        id: true;
        name: true;
        email: true;
        phone: true;
      };
    };
  };
}>;
