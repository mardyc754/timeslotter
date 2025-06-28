import {
  Body,
  Controller,
  Get,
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
  async getAllEmployees() {
    return await this.employeeService.getAllEmployees();
  }

  @Post()
  @HttpCode(201)
  async createEmployee(
    @Body(new ZodValidationPipe(employeeCreationSchema))
    data: EmployeeCreationData
  ) {
    return await this.employeeService.createEmployee(data);
  }

  @Get(':id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('includeServices', ParseBoolPipe) includeServices: boolean
  ) {
    if (includeServices) {
      return await this.employeeService.getEmployeeWithServices(id);
    }

    return await this.employeeService.getEmployeeById(id);
  }

  @Get(':id/reservations')
  async getEmployeeReservations(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.employeeService.getReservationsAssignedToEmployee(id, {
      status
    });
  }

  @Get(':id/visits')
  async getEmployeeVisitParts(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.employeeService.getEmployeeVisitParts(id, status);
  }

  @Put(':id')
  async changeEmployeeData(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body(new ZodValidationPipe(changeEmployeeDataSchema))
    data: EmployeeChangeData
  ) {
    return await this.employeeService.changeEmployeeData(id, data);
  }
}
