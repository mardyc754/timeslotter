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

import { RequestError } from '@/errors/RequestError';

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
    try {
      const reservation = await this.reservationService.createReservation(body);

      return reservation;
    } catch (err) {
      if (err instanceof RequestError) {
        throw new BadRequestException({
          message: err.message
        });
      }
      throw new BadRequestException({
        message: 'Error when creating reservation'
      });
    }
  }

  @Put(':name/confirm')
  @UsePipes(new ZodValidationPipe(reservationConfirmationSchema))
  async confirmReservation(
    @Param('name') name: string,
    @Body() body: ReservationConfirmationData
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

      return reservation;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: `Error when cancelling reservation with name=${name}`
      });
    }
  }
}
