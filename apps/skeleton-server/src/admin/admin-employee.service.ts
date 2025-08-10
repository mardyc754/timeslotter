import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  type Employee,
  PrismaClient,
  Status,
  VisitPart
} from '@timeslotter/skeleton-db';
import {
  BackendCreateEmployeeData,
  BackendEmployeeChangeData,
  EmployeeWorkingHoursOptions
} from '@timeslotter/validation-schemas/forms/employee';
import * as bcrypt from 'bcryptjs';
import { omit, without } from 'lodash';

import {
  employeeData,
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
export class AdminEmployeeService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  public async getEmployeeById(id: Employee['id'], includeRating = false) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      ...selectEmployee
    });

    if (!employee) {
      throw new NotFoundException({
        message: `Employee with id=${id} not found`
      });
    }

    if (!includeRating) {
      return {
        employee,
        employeeRating: null
      };
    }

    const employeeRating = await this.prisma.employeeRating.aggregate({
      where: { employeeId: id },
      _avg: { rating: true },
      _count: { rating: true }
    });

    return {
      employee,
      employeeRating: employeeRating
        ? {
            avg: employeeRating._avg.rating ?? 0,
            count: employeeRating._count.rating ?? 0
          }
        : {
            avg: 0,
            count: 0
          }
    };
  }

  public async getEmployeeByEmail(email: Employee['email']) {
    const employee = await this.prisma.employee.findUnique({
      where: { email: email }
    });

    if (!employee) {
      throw new NotFoundException({
        message: `Employee with email=${email} not found`
      });
    }

    return employee;
  }

  public async getAllEmployees() {
    const employees = await this.prisma.employee.findMany({
      ...selectEmployee,
      orderBy: { id: 'asc' }
    });

    const employeesRatings = await this.prisma.employeeRating.groupBy({
      by: ['employeeId'],
      _avg: { rating: true },
      _count: { rating: true },
      where: {
        employeeId: { in: employees.map((employee) => employee.id) }
      }
    });

    return employees.map((employee) => {
      const employeeRating = employeesRatings.find(
        (rating) => rating.employeeId === employee.id
      );

      return {
        ...omit(employee, 'password'),
        employeeRating: {
          avg: employeeRating?._avg.rating ?? 0,
          count: employeeRating?._count.rating ?? 0
        }
      };
    });
  }

  public async getAllEmployeesWithVisitParts() {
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
            payment: true
          }
        },
        services: {
          include: {
            service: serviceWithUnit
          }
        }
      }
    });

    return (
      reservations?.map((reservation) => ({
        ...reservation,
        services: flattenNestedReservationServices(reservation.services)
      })) ?? null
    );
  }

  public async getEmployeeWithServices(employeeId: Employee['id']) {
    const employeeWithServices = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: {
        ...employeeData,
        services: serviceWithUnit
      }
    });

    return {
      ...omit(employeeWithServices, 'services'),
      services: employeeWithServices?.services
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

  public async getEmployeesBusyHoursForVisit(
    options?: EmployeeWorkingHoursOptions
  ) {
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
        options?.reoccurrence,
        options?.reoccurrenceType
      );

    return {
      employees: employeesWithWorkingHours,
      busyHours: sumOfTimeslots(flattenedEmployeeVisitParts)
    };
  }

  public async createEmployee(
    data: Omit<BackendCreateEmployeeData, 'confirmPassword'>
  ) {
    const { password, ...restData } = data;

    return await this.prisma.employee.create({
      data: {
        ...restData,
        password: await bcrypt.hash(password, 8),
        services: {
          connect: data.services?.map((id) => ({ id })) ?? []
        }
      },
      ...selectEmployee
    });
  }
}
