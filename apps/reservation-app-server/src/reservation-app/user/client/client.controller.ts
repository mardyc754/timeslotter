import { Roles } from '@/reservation-app/decorators/roles.decorator';
import { ReservationAppJwtGuard } from '@/reservation-app/guards/reservation-app-jwt.guard';
import { RolesGuard } from '@/reservation-app/guards/roles.guard';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards
} from '@nestjs/common';
import { Status } from '@timeslotter/db-reservation-app';
import {
  type CreateAnonymousClientData,
  createAnonymousClientSchema
} from '@timeslotter/validation-schemas/api/client';

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import { ClientService } from './client.service';

@Controller('reservation-app/clients')
export class ClientController {
  constructor(private clientService: ClientService) {}

  @Post()
  @HttpCode(201)
  async createAnonymousClient(
    @Body(new ZodValidationPipe(createAnonymousClientSchema))
    body: CreateAnonymousClientData
  ) {
    try {
      const { email } = body;

      const user = await this.clientService.createClient({ email });

      return user;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: 'Error when creating new user'
      });
    }
  }

  @Get(':id')
  async getClientById(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.clientService.getClientById(id);
    } catch (error) {
      console.error(error);
      throw new NotFoundException({
        message: `Client with id=${id} not found`
      });
    }
  }

  @Get(':id/reservations')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.CLIENT)
  async getClientReservations(
    @Param('id', ParseIntPipe) id: number,
    @Query('status') status?: Status
  ) {
    try {
      const reservations = await this.clientService.getClientReservations(
        id,
        status
      );

      if (reservations !== null) {
        return reservations;
      } else {
        throw new NotFoundException({
          message: `Client with id=${id} not found`
        });
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: 'Error when finding client reservations'
      });
    }
  }
}
