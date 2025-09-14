// import prisma from '@/lib/prisma';
// import { AllServicesQueryOptions } from '@/services/TypesOfCleaningService';
import { Prisma } from '@timeslotter/db-admin';
import {
  Prisma as ReservationAppPrisma,
  prismaExclude as ReservationAppPrismaExclude,
  Service
} from '@timeslotter/db-reservation-app';

export const serviceUnit =
  ReservationAppPrisma.validator<ReservationAppPrisma.ServiceInclude>()({
    unit: true
  });

export const serviceWithUnit =
  ReservationAppPrisma.validator<ReservationAppPrisma.ServiceDefaultArgs>()({
    include: serviceUnit
  });

export const selectEmployee =
  ReservationAppPrisma.validator<ReservationAppPrisma.EmployeeDefaultArgs>()({
    select: ReservationAppPrismaExclude('Employee', ['password'])
  });

export const employeeData =
  ReservationAppPrisma.validator<ReservationAppPrisma.EmployeeSelect>()(
    ReservationAppPrismaExclude('Employee', ['password'])
  );

export const getSingleServiceData = (id: Service['id']) => {
  return ReservationAppPrisma.validator<ReservationAppPrisma.ServiceFindUniqueArgs>()(
    {
      where: { id },
      include: {
        ...serviceUnit,
        primaryServices: serviceWithUnit,
        secondaryServices: serviceWithUnit,
        frequencies: true
      }
    }
  );
};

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
