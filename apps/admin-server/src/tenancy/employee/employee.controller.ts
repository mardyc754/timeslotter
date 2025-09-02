import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query
} from '@nestjs/common';
import { Employee, Status } from '@timeslotter/db-reservation-app';
import {
  type BackendCreateEmployeeData,
  type BackendEmployeeChangeData,
  backendChangeEmployeeDataSchema,
  backendCreateEmployeeSchema
} from '@timeslotter/validation-schemas/forms/employee';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { EmployeeService } from './employee.service';

@Controller('admin/employees')
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Get()
  async getAllEmployees(
    @Query() params: Record<string, string>,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.getAllEmployees(params, headers);
  }

  @Post()
  @HttpCode(201)
  async createEmployee(
    @Body(new ZodValidationPipe(backendCreateEmployeeSchema))
    data: BackendCreateEmployeeData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.createEmployee(data, headers);
  }

  @Get(':id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query() query: Record<string, string>,
    @Headers() headers?: Record<string, string>
  ) {
    return await this.employeeService.getEmployeeById(id, query, headers);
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
    @Body(new ZodValidationPipe(backendChangeEmployeeDataSchema))
    data: BackendEmployeeChangeData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.employeeService.changeEmployeeData(id, data, headers);
  }
}
