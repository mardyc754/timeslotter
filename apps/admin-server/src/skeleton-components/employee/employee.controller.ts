import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Put,
  Query
} from '@nestjs/common';
import { Employee, Status } from '@timeslotter/skeleton-db';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  EmployeeChangeData,
  EmployeeCreationData,
  changeEmployeeDataSchema,
  employeeCreationSchema
} from '@/schemas/employee';

import { EmployeeService } from './employee.service';

@Controller('employees')
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Get()
  async getAllEmployees(
    @Param() params: Record<string, string>,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.getAllEmployees(params, headers);
  }

  @Post()
  @HttpCode(201)
  async createEmployee(
    @Body(new ZodValidationPipe(employeeCreationSchema))
    data: EmployeeCreationData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.createEmployee(data, headers);
  }

  @Get(':id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('includeServices', ParseBoolPipe) includeServices: boolean,
    @Headers() headers: Record<string, string>
  ) {
    if (includeServices) {
      return await this.employeeService.getEmployeeWithServices(id, headers);
    }

    return await this.employeeService.getEmployeeById(id, headers);
  }

  @Get(':id/reservations')
  async getEmployeeReservations(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.getReservationsAssignedToEmployee(
      id,
      {
        status
      },
      headers
    );
  }

  @Get(':id/visits')
  async getEmployeeVisitParts(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.getEmployeeVisitParts(
      id,
      status,
      headers
    );
  }

  @Put(':id')
  async changeEmployeeData(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body(new ZodValidationPipe(changeEmployeeDataSchema))
    data: EmployeeChangeData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.changeEmployeeData(id, data, headers);
  }
}
