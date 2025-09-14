import { Body, Controller, Post } from '@nestjs/common';

import { AdminReservationAppDatabaseService } from './admin-reservation-app-database.service';

@Controller('admin/databases')
export class DatabaseController {
  constructor(
    private adminReservationAppDatabaseService: AdminReservationAppDatabaseService
  ) {}

  @Post()
  async createReservationAppDatabase(
    @Body()
    body: {
      subdomain: string;
    }
  ) {
    return await this.adminReservationAppDatabaseService.createReservationAppDatabase(
      body.subdomain
    );
  }
}
