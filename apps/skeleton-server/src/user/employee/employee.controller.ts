import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Query,
  UsePipes
} from '@nestjs/common';
import { Employee, FrequencyValue, Status } from '@prisma/client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  EmployeeBusyHoursQueryType,
  employeeBusyHoursQuerySchema
} from '@/schemas/employee';

import { EmployeeService } from './employee.service';

@Controller('employees')
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Get()
  async getAllEmployees() {
    const employees = await this.employeeService.getAllEmployees();

    if (employees !== null) {
      return employees;
    } else {
      throw new BadRequestException({
        message: 'Error when receiving all employees'
      });
    }
  }

  @Get('busy-hours')
  @UsePipes(new ZodValidationPipe(employeeBusyHoursQuerySchema))
  async getEmployeesBusyHours(@Query() query: EmployeeBusyHoursQueryType) {
    try {
      const employees =
        await this.employeeService.getEmployeesBusyHoursForVisit({
          visitIds: query.visitIds
            ? query.visitIds.split(',').map((id) => parseInt(id))
            : undefined,
          frequency: query.frequency as FrequencyValue | undefined,
          period: query.period,
          excludeFrom: query.excludeFrom,
          excludeTo: query.excludeTo
        });

      return employees;
    } catch (error) {
      throw new BadRequestException({
        message: 'Error when fetching employees busy hours'
      });
    }
  }

  @Get(':id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('includeServices', ParseBoolPipe) includeServices: boolean
  ) {
    try {
      if (includeServices) {
        const employee = await this.employeeService.getEmployeeWithServices(id);

        if (employee) {
          return employee;
        } else {
          throw new NotFoundException({
            message: `Employee with id=${id} not found`
          });
        }
      }

      const employee = await this.employeeService.getEmployeeById(id);

      if (employee) {
        return employee;
      } else {
        throw new NotFoundException({
          message: `Employee with id=${id} not found`
        });
      }
    } catch (error) {
      throw new BadRequestException({
        message: `Error when receiving employee data`
      });
    }
  }

  @Get(':id/reservations')
  async getEmployeeReservations(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    try {
      const reservations =
        await this.employeeService.getReservationsAssignedToEmployee(id, {
          status
        });

      return reservations;
    } catch (error) {
      throw new BadRequestException({
        message: `Error when receiving employee reservations`
      });
    }
  }

  @Get(':id/visits')
  async getEmployeeVisitParts(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    try {
      const visits = await this.employeeService.getEmployeeVisitParts(
        id,
        status
      );

      return visits;
    } catch (error) {
      throw new BadRequestException({
        message: `Error when receiving employee visits`
      });
    }
  }
}
