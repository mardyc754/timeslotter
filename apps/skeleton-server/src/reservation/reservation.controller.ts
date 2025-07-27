import { Roles } from '@/user/auth/decorators/roles.decorator';
import { RolesGuard } from '@/user/auth/guards/roles.guard';
import { SkeletonJwtGuard } from '@/user/auth/guards/skeleton-jwt.guard';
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

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  type ReservationConfirmationData,
  type ReservationCreationData,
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
  async createReservation(
    @Body() body: ReservationCreationData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.reservationService.createReservation(body, headers);
  }

  @Put(':name/confirm')
  @UseGuards(SkeletonJwtGuard, RolesGuard)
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
  @UseGuards(SkeletonJwtGuard, RolesGuard)
  @Roles(UserRole.EMPLOYEE, UserRole.CLIENT)
  async cancelReservation(
    @Param('name') name: string,
    @Headers() headers: Record<string, string>
  ) {
    return await this.reservationService.cancelReservation(name, headers);
  }
}
