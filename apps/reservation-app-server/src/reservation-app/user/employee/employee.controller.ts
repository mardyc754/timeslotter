import { Roles } from '@/reservation-app/decorators/roles.decorator';
import { ReservationAppJwtGuard } from '@/reservation-app/guards/reservation-app-jwt.guard';
import { RolesGuard } from '@/reservation-app/guards/roles.guard';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
  UsePipes
} from '@nestjs/common';
import { Employee, Status } from '@timeslotter/db-reservation-app';
import {
  type RateEmployeeData,
  rateEmployeeSchema
} from '@timeslotter/validation-schemas/api/employee';
import {
  type EmployeeBusyHoursQueryType,
  employeeBusyHoursQuerySchema
} from '@timeslotter/validation-schemas/forms/employee';

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import { User } from '../../decorators/user.decorator';
import { type ReservationAppJwtPayload } from '../auth/types';
import { EmployeeService } from './employee.service';

@Controller('reservation-app/employees')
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
      reoccurrence: parseInt(query.reoccurrence ?? '1'),
      reoccurrenceType: query.reoccurrenceType,
      period: query.period,
      excludeFrom: query.excludeFrom,
      excludeTo: query.excludeTo
    });
  }

  @Get(':id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('includeServices', ParseBoolPipe) includeServices = false,
    @Query('includeRating', ParseBoolPipe) includeRatings = false
  ) {
    if (includeServices) {
      return await this.employeeService.getEmployeeWithServices(
        id,
        includeRatings
      );
    }

    return await this.employeeService.getEmployeeById(id);
  }

  @Get(':id/reservations')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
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
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.EMPLOYEE)
  async getEmployeeVisitParts(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.employeeService.getEmployeeVisitParts(id, status);
  }

  @Post(':id/rate')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.CLIENT)
  async rateEmployee(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body(new ZodValidationPipe(rateEmployeeSchema)) rating: RateEmployeeData,
    @User() user: ReservationAppJwtPayload
  ) {
    return await this.employeeService.rateEmployee(id, user.userId, rating);
  }
}
