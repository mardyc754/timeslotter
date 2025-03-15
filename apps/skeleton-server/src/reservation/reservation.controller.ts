import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  UsePipes
} from '@nestjs/common';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  ReservationConfirmationData,
  ReservationCreationData,
  reservationConfirmationSchema,
  reservationCreationSchema
} from '@/schemas/reservation';

import { ReservationService } from './reservation.service';

@Controller('reservations')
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
  @UsePipes(new ZodValidationPipe(reservationCreationSchema))
  async createReservation(@Body() body: ReservationCreationData) {
    return await this.reservationService.createReservation(body);
  }

  @Put(':name/confirm')
  async confirmReservation(
    @Param('name') name: string,
    @Body(new ZodValidationPipe(reservationConfirmationSchema))
    body: ReservationConfirmationData
  ) {
    return await this.reservationService.confirmReservation(
      name,
      body.employeeId
    );
  }

  @Put(':name/cancel')
  async cancelReservation(@Param('name') name: string) {
    return await this.reservationService.cancelReservation(name);
  }
}
