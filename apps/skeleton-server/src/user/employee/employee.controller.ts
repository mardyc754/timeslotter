import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UsePipes
} from '@nestjs/common';
import { Employee, Frequency, Status } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { omit } from 'lodash';

import { RequestError } from '@/errors/RequestError';

import { ZodValidationPipe } from '@/common/zod.pipe';

import type {
  EmployeeChangeData,
  EmployeeCreationData
} from '@/schemas/employee';
import {
  EmployeeBusyHoursQueryType,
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

  @Get('busy-hours')
  @UsePipes(new ZodValidationPipe(employeeBusyHoursQuerySchema))
  async getEmployeesBusyHours(@Query() query: EmployeeBusyHoursQueryType) {
    try {
      const employees =
        await this.employeeService.getEmployeesBusyHoursForVisit({
          visitIds: query.visitIds
            ? query.visitIds.split(',').map((id) => parseInt(id))
            : undefined,
          frequency: query.frequency as Frequency | undefined,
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

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(employeeCreationSchema))
  async createEmployee(@Body() body: EmployeeCreationData) {
    const { email, password, confirmPassword } = body;

    if (password !== confirmPassword) {
      throw new BadRequestException({
        message: 'Password and confirm password do not match',
        affectedField: 'confirmPassword'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    try {
      const user = await this.employeeService.getEmployeeByEmail(email);

      if (user !== null) {
        throw new ConflictException({
          message: 'Employee with given email already exists',
          affectedField: 'email'
        });
      }

      const employee = await this.employeeService.createEmployee({
        ...omit(body, 'confirmPassword', 'password'),
        password: hashedPassword
      });

      return omit(employee, 'password');
    } catch (error) {
      throw new BadRequestException({
        message: `Error when creating new employee`
      });
    }
  }

  @Put(':id')
  @UsePipes(new ZodValidationPipe(changeEmployeeDataSchema))
  async changeEmployeeData(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body() body: EmployeeChangeData
  ) {
    try {
      const newLinkedServices = await this.employeeService.changeEmployeeData(
        id,
        body
      );

      if (newLinkedServices === null) {
        throw new NotFoundException({
          message: `Employee with id=${id} not found`
        });
      }

      return newLinkedServices;
    } catch (error) {
      throw new BadRequestException({
        message:
          error instanceof RequestError
            ? error.message
            : `Error when changing employee data`
      });
    }
  }
}
