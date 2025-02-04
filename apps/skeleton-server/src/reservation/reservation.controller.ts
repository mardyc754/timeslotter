import { EmailService } from '@/email/email.service';
import {
  BadRequestException,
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
    try {
      return await this.reservationService.getAllReservations();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: 'Error when receiving all reservations'
      });
    }
  }

  @Get(':name')
  async getReservationByName(@Param('name') name: string) {
    try {
      const reservation =
        await this.reservationService.getReservationByName(name);

      if (!reservation) {
        throw new NotFoundException({
          message: `Reservation with name=${name} not found`
        });
      }

      return reservation;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: `Error when creating reservation with name=${name}`
      });
    }
  }

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(reservationCreationSchema))
  async createReservation(@Body() body: ReservationCreationData) {
    const reservation = await this.reservationService.createReservation(body);
    const { bookerEmail } = body;

    if (!reservation) {
      throw new BadRequestException({
        message: 'Error when creating reservation'
      });
    }

    this.emailService.informClientAboutCreatedReservation(
      bookerEmail,
      reservation
    );

    const uniqueEmployeeEmails = new Set(
      reservation.visits.flatMap((visit) =>
        visit.visitParts.map((visitPart) => visitPart.employee.email)
      )
    );

    uniqueEmployeeEmails.forEach((employeeEmail) => {
      this.emailService.informEmployeeAboutUpcomingVisits(
        employeeEmail,
        reservation.visits.flatMap((visit) =>
          visit.visitParts.filter(
            (visitPart) => visitPart.employee.email === employeeEmail
          )
        )
      );
    });

    return reservation;
  }

  @Put(':name/confirm')
  async confirmReservation(
    @Param('name') name: string,
    @Body(new ZodValidationPipe(reservationConfirmationSchema))
    body: ReservationConfirmationData
  ) {
    const { employeeId } = body;

    try {
      const reservation = await this.reservationService.confirmReservation(
        name,
        employeeId
      );

      if (!reservation) {
        throw new NotFoundException({
          message: `Reservation with name=${name} not found`
        });
      }

      this.emailService.informClientAboutVisitStatusChange(
        reservation.client.email,
        reservation.visits[0]
      );

      return reservation;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: `Error on confirm reservation name=${name}`
      });
    }
  }

  @Put(':name/cancel')
  async cancelReservation(@Param('name') name: string) {
    try {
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

      const uniqueEmployeeEmails = new Set(
        reservation.visits.flatMap((visit) =>
          visit.visitParts.map((visitPart) => visitPart.employee.email)
        )
      );

      uniqueEmployeeEmails.forEach((employeeEmail) => {
        this.emailService.informEmployeeAboutVisitStatusChange(
          employeeEmail,
          reservation.visits.flatMap((visit) =>
            visit.visitParts.filter(
              (visitPart) => visitPart.employee.email === employeeEmail
            )
          )
        );
      });

      return reservation;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: `Error when cancelling reservation with name=${name}`
      });
    }
  }
}
