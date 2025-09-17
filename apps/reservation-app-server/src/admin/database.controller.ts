import { Body, Controller, Post } from '@nestjs/common';
import {
  type CreateDatabaseData,
  createDatabaseSchema
} from '@timeslotter/validation-schemas/forms/company';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { AdminReservationAppDatabaseService } from './admin-reservation-app-database.service';

@Controller('admin/databases')
export class DatabaseController {
  constructor(
    private adminReservationAppDatabaseService: AdminReservationAppDatabaseService
  ) {}

  @Post()
  async createReservationAppDatabase(
    @Body(new ZodValidationPipe(createDatabaseSchema))
    body: CreateDatabaseData
  ) {
    return await this.adminReservationAppDatabaseService.createReservationAppDatabase(
      body.subdomain
    );
  }
}
