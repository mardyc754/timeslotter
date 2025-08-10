// import prisma from '@/lib/prisma';
// import { AllServicesQueryOptions } from '@/services/TypesOfCleaningService';
import { Prisma, Service, Status } from '@timeslotter/skeleton-db';

import { prismaExclude } from '@/lib/prismaExclude';

import { Timeslot } from '@/utils/timeslotUtils';

export const serviceUnit = Prisma.validator<Prisma.ServiceInclude>()({
  unit: true
});

export const serviceWithUnit = Prisma.validator<Prisma.ServiceDefaultArgs>()({
  include: serviceUnit
});

export const serviceWithUnitAndPrice =
  Prisma.validator<Prisma.ServiceDefaultArgs>()({
    include: {
      unit: true,
      servicePrices: true
    }
  });

export const selectEmployee = Prisma.validator<Prisma.EmployeeDefaultArgs>()({
  select: prismaExclude('Employee', ['password'])
});

export const employeeData = Prisma.validator<Prisma.EmployeeSelect>()(
  prismaExclude('Employee', ['password'])
);

export const serviceEmployees = Prisma.validator<
  Pick<Prisma.ServiceDefaultArgs, 'select'>
>()({
  select: prismaExclude('Employee', ['password'])
});

// export const getServiceEmployees = (include: boolean) => {
//   if (!include) {
//     return undefined;
//   }

//   return Prisma.validator(
//     prisma,
//     'service',
//     'findMany',
//     'select'
//   )({
//     employees: {
//       select: prismaExclude('Employee', ['password'])
//     }
//   });
// };

// export const getAllServicesData = (options?: AllServicesQueryOptions) => {
//   return Prisma.validator<Prisma.ServiceFindManyArgs>()({
//     where: options?.primaryOnly ? { isPrimary: true } : undefined,
//     include: {
//       ...serviceUnit,
//       employees: options?.includeEmployees ? serviceEmployees : undefined
//     }
//   });
// };

export const getSingleServiceData = (id: Service['id']) => {
  return Prisma.validator<Prisma.ServiceFindUniqueArgs>()({
    where: { id },
    include: {
      ...serviceUnit,
      servicePrices: true,
      primaryServices: serviceWithUnitAndPrice,
      secondaryServices: serviceWithUnitAndPrice,
      frequencies: true,
      serviceExtraRequirements: {
        include: {
          serviceExtraRequirementPrices: true
        }
      }
    }
  });
};

export const visitPartWithEmployee = Prisma.validator<
  Prisma.VisitPartAggregateArgs & Prisma.VisitPartDefaultArgs
>()({
  include: {
    employee: selectEmployee
  },
  orderBy: {
    startDate: 'asc'
  }
});

export const visitPartWithEmployeeAndService = Prisma.validator<
  Prisma.VisitPartAggregateArgs & Prisma.VisitPartDefaultArgs
>()({
  include: {
    employee: selectEmployee,
    service: serviceWithUnit
  },
  orderBy: {
    startDate: 'asc'
  }
});

export const serviceInclude =
  Prisma.validator<Prisma.ReservationServiceDefaultArgs>()({
    include: {
      service: {
        include: {
          unit: true,
          servicePrices: true
        }
      }
    }
  });

export const fullReservationDataInclude =
  Prisma.validator<Prisma.ReservationDefaultArgs>()({
    include: {
      visits: {
        include: {
          visitParts: visitPartWithEmployee
        }
      },
      services: serviceInclude,
      address: true
    }
  });

export const includeFullPaymentData =
  Prisma.validator<Prisma.PaymentDefaultArgs>()({
    include: {
      servicePayments: true,
      serviceExtraRequirementPayments: true
    }
  });

export const includeAllVisitData = Prisma.validator<Prisma.VisitDefaultArgs>()({
  include: {
    payment: includeFullPaymentData,
    visitParts: visitPartWithEmployeeAndService,
    visitExtraRequirements: true
    // include services only if the option is true
  }
});

export const includeVisitParts = Prisma.validator<
  Prisma.VisitPartAggregateArgs & Prisma.VisitPartDefaultArgs
>()({
  include: {
    service: serviceWithUnit,
    visit: {
      include: {
        reservation: {
          include: {
            address: true,
            frequency: true
          }
        }
      }
    }
  },
  orderBy: {
    startDate: 'asc'
  }
});

export const includeServiceVisitPartsAndReservation =
  Prisma.validator<Prisma.EmployeeDefaultArgs>()({
    include: {
      services: serviceWithUnit,
      visitParts: includeVisitParts
    }
  });

export const visitPartTimeframe = (
  cyclicRanges: Timeslot[] | null,
  excludeFrom?: string,
  excludeTo?: string
) => {
  return Prisma.validator<
    Prisma.VisitPartAggregateArgs & Prisma.VisitPartDefaultArgs
  >()({
    where: {
      OR: cyclicRanges?.map(({ startDate, endDate }) => ({
        startDate: {
          gte: startDate
        },
        endDate: {
          lte: endDate
        }
      })),
      NOT: {
        startDate: {
          gte: excludeFrom
        },
        endDate: {
          lte: excludeTo
        }
      }
    },
    orderBy: {
      startDate: 'asc'
    }
  });
};

export const reservationWithGivenStatuses = (statuses: Status[]) => {
  return Prisma.validator<Prisma.ReservationWhereInput>()({
    visits: {
      some:
        statuses.length > 0
          ? visitWithVisitPartsWithGivenStatuses(statuses)
          : undefined
    }
  });
};

export const visitWithVisitPartsWithGivenStatuses = (statuses: Status[]) => {
  return Prisma.validator<Prisma.VisitWhereInput>()({
    visitParts: { some: visitPartstWithGivenStatuses(statuses) }
  });
};

export const visitPartstWithGivenStatuses = (statuses: Status[]) => {
  return Prisma.validator<Prisma.VisitPartWhereInput>()({
    status: { in: statuses }
  });
};

export const includeFullReservationDetails =
  Prisma.validator<Prisma.ReservationDefaultArgs>()({
    include: {
      visits: includeAllVisitData,
      address: true,
      frequency: true,
      services: serviceInclude,
      client: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true
        }
      }
    }
  });

export const selectClientWithCompany =
  Prisma.validator<Prisma.ClientDefaultArgs>()({
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true
    }
  });

export const visitWithVisitPartWithEmployeeAndService =
  Prisma.validator<Prisma.VisitDefaultArgs>()({
    include: {
      visitParts: {
        include: {
          employee: {
            select: prismaExclude('Employee', ['password'])
          },
          service: serviceWithUnit
        }
      },
      visitExtraRequirements: true,
      payment: includeFullPaymentData
    }
  });

export const includeServiceExtraRequirements =
  Prisma.validator<Prisma.ServiceExtraRequirementDefaultArgs>()({
    include: {
      serviceExtraRequirementPrices: true
    }
  });
