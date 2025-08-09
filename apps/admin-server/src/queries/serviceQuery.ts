// import prisma from '@/lib/prisma';
// import { AllServicesQueryOptions } from '@/services/TypesOfCleaningService';
import { Prisma } from '@prisma/admin-client';
import {
  Service,
  Prisma as SkeletonPrisma,
  prismaExclude as skeletonPrismaExclude
} from '@timeslotter/skeleton-db';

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
    select: skeletonPrismaExclude('Employee', ['password'])
  });

export const employeeData =
  SkeletonPrisma.validator<SkeletonPrisma.EmployeeSelect>()(
    skeletonPrismaExclude('Employee', ['password'])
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

export const companyInclude = Prisma.validator<Prisma.CompanyInclude>()({
  emailServerConfig: true,
  smsGatewayConfig: true,
  bookingRules: true,
  stripeGatewayConfig: true,
  companyAddress: true
});

export const includeFullCompanyDetails =
  Prisma.validator<Prisma.CompanyDefaultArgs>()({
    omit: {
      databaseConfigId: true
    },
    include: companyInclude
  });
