import { Roles } from '@/user/auth/decorators/roles.decorator';
import {
  BadRequestException,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Query,
  UseGuards,
  UsePipes
} from '@nestjs/common';
import { Employee, FrequencyValue, Status } from '@prisma/client';

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  type EmployeeBusyHoursQueryType,
  employeeBusyHoursQuerySchema
} from '@/schemas/employee';

import { RolesGuard } from '../auth/guards/roles.guard';
import { SkeletonJwtGuard } from '../auth/guards/skeleton-jwt.guard';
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
    return await this.employeeService.getEmployeesBusyHoursForVisit({
      visitIds: query.visitIds
        ? query.visitIds.split(',').map((id) => parseInt(id))
        : undefined,
      frequency: query.frequency as FrequencyValue | undefined,
      period: query.period,
      excludeFrom: query.excludeFrom,
      excludeTo: query.excludeTo
    });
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
  @UseGuards(SkeletonJwtGuard, RolesGuard)
  @Roles(UserRole.EMPLOYEE)
  async getEmployeeReservations(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.employeeService.getReservationsAssignedToEmployee(id, {
      status
    });
  }

  @Get(':id/visits')
  @UseGuards(SkeletonJwtGuard, RolesGuard)
  @Roles(UserRole.EMPLOYEE)
  async getEmployeeVisitParts(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.employeeService.getEmployeeVisitParts(id, status);
  }
}
