import { EmailService } from '@/email/email.service';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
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
  constructor(
    private reservationService: ReservationService,
    private emailService: EmailService
  ) {}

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
    const { reservation, visits, employees } =
      await this.reservationService.createReservation(body);
    const { bookerEmail } = body;

    this.emailService.informClientAboutCreatedReservation(
      bookerEmail,
      reservation,
      visits
    );

    this.emailService.informEmployeesAboutNewReservation(employees, visits);

    return reservation;
  }

  @Put(':name/confirm')
  async confirmReservation(
    @Param('name') name: string,
    @Body(new ZodValidationPipe(reservationConfirmationSchema))
    body: ReservationConfirmationData
  ) {
    const { employeeId } = body;

    const reservation = await this.reservationService.confirmReservation(
      name,
      employeeId
    );

    this.emailService.informClientAboutReservationStatusChange(
      reservation.client.email,
      reservation
    );

    this.emailService.informEmployeesAboutReservationStatusChange(reservation);

    return reservation;
  }

  @Put(':name/cancel')
  async cancelReservation(@Param('name') name: string) {
    const reservation = await this.reservationService.cancelReservation(name);

    if (!reservation) {
      throw new NotFoundException({
        message: `Reservation with name=${name} not found`
      });
    }

    this.emailService.informClientAboutCanceledReservation(
      reservation.client.email,
      reservation
    );

    this.emailService.informEmployeesAboutReservationStatusChange(reservation);

    return reservation;
  }
}
