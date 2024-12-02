import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Put,
  Query
} from '@nestjs/common';
import { Employee, FrequencyValue, Status } from '@prisma/client';
import { omit } from 'lodash';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  EmployeeBusyHoursQueryType,
  EmployeeChangeData,
  EmployeeCreationData,
  changeEmployeeDataSchema,
  employeeBusyHoursQuerySchema,
  employeeCreationSchema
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

  @Post()
  @HttpCode(201)
  async createEmployee(
    @Body(new ZodValidationPipe(employeeCreationSchema))
    data: EmployeeCreationData
  ) {
    try {
      console.log('data', data);
      const newEmployee = await this.employeeService.createEmployee(
        omit(data, 'confirmPassword')
      );

      return newEmployee;
    } catch (error) {
      console.log('error', error);
      throw new BadRequestException({
        message: `Error when creating new employee`
      });
    }
  }

  @Get('busy-hours')
  async getEmployeesBusyHours(
    @Query(new ZodValidationPipe(employeeBusyHoursQuerySchema))
    query: EmployeeBusyHoursQueryType
  ) {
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

  @Put(':id')
  async changeEmployeeData(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body(new ZodValidationPipe(changeEmployeeDataSchema))
    data: EmployeeChangeData
  ) {
    try {
      const updatedEmployee = await this.employeeService.changeEmployeeData(
        id,
        data
      );

      return updatedEmployee;
    } catch (error) {
      throw new BadRequestException({
        message: `Error when updating employee with id=${id}`
      });
    }
  }
}
