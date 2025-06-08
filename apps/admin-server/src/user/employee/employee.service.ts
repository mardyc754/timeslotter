import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { type Employee, Status, VisitPart } from '@timeslotter/skeleton-db';
import {
  employeeData,
  includeServiceVisitPartsAndReservation, // includeServiceVisitPartsAndReservation,
  includeVisitParts,
  selectEmployee,
  serviceWithUnit,
  visitPartTimeframe
} from '@timeslotter/skeleton-db';
import * as bcrypt from 'bcrypt';
import { omit, without } from 'lodash';

import {
  EmployeeChangeData,
  type EmployeeCreationData,
  EmployeeWorkingHoursOptions
} from '@/schemas/employee';

import { flattenNestedReservationServices } from '@/utils/services';
import { getCyclicDateRanges } from '@/utils/timeslotUtils';
import {
  getEmployeesBusyHoursData,
  sumOfTimeslots
} from '@/utils/timeslotUtils';

type EmployeeReservationQueryOptions = {
  status: Status;
};

@Injectable()
export class EmployeeService {
  constructor(private skeletonPrisma: DynamicDbService) {}

  public async getEmployeeById(id: Employee['id']) {
    // TODO: hardcode userId for now, need to get it from the request context
    const prisma = await this.skeletonPrisma.getClient(1);

    const employee = await prisma.employee.findUnique({
      where: { id },
      ...selectEmployee
    });

    if (!employee) {
      throw new NotFoundException({
        message: `Employee with id=${id} not found`
      });
    }

    return employee;
  }

  public async getEmployeeByEmail(email: Employee['email']) {
    const prisma = await this.skeletonPrisma.getClient(1);

    const employee = await prisma.employee.findUnique({
      where: { companyId_email: { email, companyId: 1 } },
      ...selectEmployee
    });

    if (!employee) {
      throw new NotFoundException({
        message: `Employee with email=${email} not found`
      });
    }

    return employee;
  }

  public async getAllEmployees() {
    const prisma = await this.skeletonPrisma.getClient(1);

    const employees = await prisma.employee.findMany({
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
    const prisma = await this.skeletonPrisma.getClient(1);

    const visits = await prisma.visitPart.findMany({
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
    const prisma = await this.skeletonPrisma.getClient(1);

    const reservations = await prisma.reservation.findMany({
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
            visitParts: { where: { employeeId: id } }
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
    const prisma = await this.skeletonPrisma.getClient(1);

    const employeeWithServices = await prisma.employee.findUnique({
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

  // admin only
  public async createEmployee(
    data: Omit<EmployeeCreationData, 'confirmPassword'>
  ) {
    const { password, ...restData } = data;
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.employee.create({
      data: {
        ...restData,
        password: await bcrypt.hash(password, 8),
        services: {
          connect: data.services?.map((id) => ({ id })) ?? []
        },
        companyId: 1 // TODO: remove hardcoded companyId
      },
      ...selectEmployee
    });
  }

  public async changeEmployeeData(
    employeeId: Employee['id'],
    data: Partial<EmployeeChangeData>
  ) {
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.$transaction(async (tx) => {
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
    const prisma = await this.skeletonPrisma.getClient(1);

    const periodParams = options?.period?.split('-');
    // not sure if there should be added 1 to the month
    // in order not to count it from 0
    const year = periodParams?.[0] ? parseInt(periodParams[0]) : undefined;
    const month = periodParams?.[1] ? parseInt(periodParams[1]) : undefined;

    const cyclicRanges = getCyclicDateRanges(year, month, options?.frequency);

    const employees = await prisma.employee.findMany({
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
      getEmployeesBusyHoursData(employees, cyclicRanges, options?.frequency);

    return {
      employees: employeesWithWorkingHours,
      busyHours: sumOfTimeslots(flattenedEmployeeVisitParts)
    };
  }
}
