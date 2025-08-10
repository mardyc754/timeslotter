import { BookingRulesService } from '@/company/booking-rules/booking-rules.service';
import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import {
  type Employee,
  PrismaClient,
  Status,
  VisitPart
} from '@timeslotter/skeleton-db';
import { RateEmployeeData } from '@timeslotter/validation-schemas/api/employee';
import {
  BackendEmployeeChangeData,
  EmployeeWorkingHoursOptions
} from '@timeslotter/validation-schemas/forms/employee';
import { omit, without } from 'lodash';

import {
  employeeData,
  includeFullPaymentData,
  includeServiceVisitPartsAndReservation,
  includeVisitParts,
  selectEmployee,
  serviceWithUnit,
  visitPartTimeframe
} from '@/common/prismaQuery';

import { getCyclicDateRanges } from '@/utils/timeslotUtils';
import {
  getEmployeesBusyHoursData,
  sumOfTimeslots
} from '@/utils/timeslotUtils';
import { flattenNestedReservationServices } from '@/utils/visits';

type EmployeeReservationQueryOptions = {
  status: Status;
};

@Injectable()
export class EmployeeService {
  constructor(
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    private bookingRulesService: BookingRulesService,
    @Inject(REQUEST) private readonly req: { tenantId: string; url: string }
  ) {}

  public async getEmployeeById(id: Employee['id']) {
    return await this.prisma.employee.findUnique({
      where: { id },
      ...selectEmployee
    });
  }

  public async getEmployeeByEmail(email: Employee['email']) {
    return await this.prisma.employee.findUnique({
      where: { email: email }
    });
  }

  public async getAllEmployees() {
    const employees = await this.prisma.employee.findMany({
      ...includeServiceVisitPartsAndReservation,
      orderBy: { id: 'asc' }
    });

    return employees.map((employee) => ({
      ...omit(employee, 'services', 'password'),
      visitParts: employee.visitParts.map((visitPart) => ({
        ...omit(visitPart, 'visit'),
        reservation: visitPart.visit.reservation,
        service: visitPart.service
      }))
    }));
  }

  public async getEmployeeVisitParts(
    employeeId: Employee['id'],
    status?: VisitPart['status']
  ) {
    const visits = await this.prisma.visitPart.findMany({
      where: {
        employeeId,
        status: status
      },
      ...includeVisitParts
    });

    return visits.map((visit) => ({
      ...omit(visit, 'employeeService', 'visit'),
      reservation: visit.visit.reservation,
      service: visit.service
    }));
  }

  public async getReservationsAssignedToEmployee(
    id: Employee['id'],
    options?: EmployeeReservationQueryOptions
  ) {
    const reservations = await this.prisma.reservation.findMany({
      where: {
        visits: {
          some: {
            visitParts: { some: { employeeId: id, status: options?.status } }
          }
        }
      },
      include: {
        visits: {
          where: {
            visitParts: { some: { employeeId: id } }
          },
          include: {
            visitParts: { where: { employeeId: id } },
            payment: includeFullPaymentData
          }
        },
        services: {
          include: {
            service: serviceWithUnit
          }
        },
        frequency: true
      }
    });

    return (
      reservations?.map((reservation) => ({
        ...reservation,
        services: flattenNestedReservationServices(reservation.services)
      })) ?? null
    );
  }

  public async getEmployeeWithServices(
    employeeId: Employee['id'],
    includeRatings: boolean = false
  ) {
    const employeeWithServices = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: {
        ...employeeData,
        services: serviceWithUnit
      }
    });

    const basicData = {
      ...omit(employeeWithServices, 'services'),
      services: employeeWithServices?.services
    };

    if (!includeRatings) {
      return basicData;
    }

    const employeeRating = await this.prisma.employeeRating.aggregate({
      where: { employeeId },
      _avg: { rating: true },
      _count: { rating: true }
    });

    return {
      ...basicData,
      employeeRating: {
        avg: employeeRating?._avg.rating ?? 0,
        count: employeeRating?._count.rating ?? 0
      }
    };
  }

  public async getEmployeesBusyHoursForVisit(
    options?: EmployeeWorkingHoursOptions
  ) {
    const bookingRules =
      await this.bookingRulesService.getBookingRulesByTenantId(
        this.req.tenantId
      );

    if (!bookingRules) {
      throw new BadRequestException(
        'Cannot determine busy hours - booking rules not defined'
      );
    }

    const periodParams = options?.period?.split('-');
    // not sure if there should be added 1 to the month
    // in order not to count it from 0
    const year = periodParams?.[0] ? parseInt(periodParams[0]) : undefined;
    const month = periodParams?.[1] ? parseInt(periodParams[1]) : undefined;

    const cyclicRanges = getCyclicDateRanges(
      year,
      month,
      options?.reoccurrence,
      options?.reoccurrenceType
    );

    const employees = await this.prisma.employee.findMany({
      where: {
        visitParts: {
          some: { visitId: { in: options?.visitIds } }
        }
      },
      select: {
        ...employeeData,
        services: {
          include: {
            visitParts: {
              ...visitPartTimeframe(
                cyclicRanges,
                options?.excludeFrom,
                options?.excludeTo
              )
            }
          }
        }
      }
    });

    const { employeesWithWorkingHours, flattenedEmployeeVisitParts } =
      getEmployeesBusyHoursData(
        employees,
        cyclicRanges,
        bookingRules,
        options?.reoccurrence,
        options?.reoccurrenceType
      );

    return {
      employees: employeesWithWorkingHours,
      busyHours: sumOfTimeslots(flattenedEmployeeVisitParts)
    };
  }

  public async changeEmployeeData(
    employeeId: Employee['id'],
    data: Partial<BackendEmployeeChangeData>
  ) {
    return await this.prisma.$transaction(async (tx) => {
      const employee = await tx.employee.findUnique({
        where: { id: employeeId },
        select: {
          ...employeeData,
          services: serviceWithUnit
        }
      });

      if (!employee) return null;

      const employeeServices = employee.services;

      const newServiceIds = data.services ?? [];

      const oldServicesIds = employeeServices.map((service) => service.id);

      const removedServiceIds = without(oldServicesIds, ...newServiceIds);
      const createdServiceIds = without(newServiceIds, ...oldServicesIds);

      const updatedEmployee = await tx.employee.update({
        where: { id: employeeId },
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          services: {
            connect: createdServiceIds.map((id) => ({ id })),
            disconnect: removedServiceIds.map((id) => ({ id }))
          }
        },
        ...selectEmployee
      });

      return updatedEmployee;
    });
  }

  public async rateEmployee(
    employeeId: Employee['id'],
    rateData: RateEmployeeData
  ) {
    await this.prisma.employeeRating.upsert({
      where: { employeeId_clientId: { employeeId, clientId: 1 } }, // Assuming clientId is 1 for now
      create: { employeeId, rating: rateData.rating, clientId: 1 },
      update: { rating: rateData.rating }
    });

    const aggregatedRating = await this.prisma.employeeRating.aggregate({
      where: { employeeId },
      _avg: { rating: true },
      _count: { rating: true }
    });

    return {
      avg: aggregatedRating._avg.rating ?? 0,
      count: aggregatedRating._count.rating ?? 0
    };
  }
}
