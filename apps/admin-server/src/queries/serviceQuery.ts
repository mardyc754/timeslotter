// import prisma from '@/lib/prisma';
// import { AllServicesQueryOptions } from '@/services/TypesOfCleaningService';
import { Prisma } from '@prisma/admin-client';
import {
  Service,
  Prisma as SkeletonPrisma,
  prismaExclude
} from '@timeslotter/skeleton-db';

import { Timeslot } from '@/utils/timeslotUtils';

export const serviceUnit =
  SkeletonPrisma.validator<SkeletonPrisma.ServiceInclude>()({
    unit: true
  });

export const serviceWithUnit =
  SkeletonPrisma.validator<SkeletonPrisma.ServiceDefaultArgs>()({
    include: serviceUnit
  });

export const selectEmployee =
  SkeletonPrisma.validator<SkeletonPrisma.EmployeeDefaultArgs>()({
    select: prismaExclude('Employee', ['password'])
  });

export const employeeData =
  SkeletonPrisma.validator<SkeletonPrisma.EmployeeSelect>()(
    prismaExclude('Employee', ['password'])
  );

export const getSingleServiceData = (id: Service['id']) => {
  return SkeletonPrisma.validator<SkeletonPrisma.ServiceFindUniqueArgs>()({
    where: { id },
    include: {
      ...serviceUnit,
      primaryServices: serviceWithUnit,
      secondaryServices: serviceWithUnit,
      frequencies: { select: { name: true, value: true } }
    }
  });
};

export const includeVisitParts = Prisma.validator<
  SkeletonPrisma.VisitPartAggregateArgs & SkeletonPrisma.VisitPartDefaultArgs
>()({
  include: {
    service: serviceWithUnit,
    visit: {
      include: {
        reservation: {
          include: {
            address: true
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
  SkeletonPrisma.validator<SkeletonPrisma.EmployeeDefaultArgs>()({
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
    SkeletonPrisma.VisitPartAggregateArgs & SkeletonPrisma.VisitPartDefaultArgs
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

export const includeFullCompanyDetails =
  Prisma.validator<Prisma.CompanyDefaultArgs>()({
    include: {
      emailServerConfig: true,
      smsGatewayConfig: true,
      bookingRules: true,
      stripeGatewayConfig: true
    }
  });
