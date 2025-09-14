import { Roles } from '@/reservation-app/decorators/roles.decorator';
import { ReservationAppJwtGuard } from '@/reservation-app/guards/reservation-app-jwt.guard';
import { RolesGuard } from '@/reservation-app/guards/roles.guard';
import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  Post,
  Put,
  UseGuards,
  UsePipes
} from '@nestjs/common';
import {
  type BackendReservationCreationData,
  type ReservationConfirmationData,
  backendReservationCreationSchema,
  reservationConfirmationSchema
} from '@timeslotter/validation-schemas/forms/orderService';

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import { ReservationService } from './reservation.service';

@Controller('reservation-app/reservations')
export class ReservationController {
  constructor(private reservationService: ReservationService) {}

  @Get()
  async getAllReservations() {
    return await this.reservationService.getAllReservations();
  }

  @Get(':name')
  async getReservationByName(@Param('name') name: string) {
    return await this.reservationService.getReservationByName(name);
  }

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(backendReservationCreationSchema))
  async createReservation(
    @Body() body: BackendReservationCreationData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.reservationService.createReservation(body, headers);
  }

  @Put(':name/confirm')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.EMPLOYEE)
  async confirmReservation(
    @Param('name') name: string,
    @Body(new ZodValidationPipe(reservationConfirmationSchema))
    body: ReservationConfirmationData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.reservationService.confirmReservation(
      name,
      body.employeeId,
      headers
    );
  }

  @Put(':name/cancel')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.EMPLOYEE, UserRole.CLIENT)
  async cancelReservation(
    @Param('name') name: string,
    @Headers() headers: Record<string, string>
  ) {
    return await this.reservationService.cancelReservation(name, headers);
  }
}
