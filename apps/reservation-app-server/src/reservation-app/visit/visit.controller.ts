import { Roles } from '@/reservation-app/decorators/roles.decorator';
import { ReservationAppJwtGuard } from '@/reservation-app/guards/reservation-app-jwt.guard';
import { RolesGuard } from '@/reservation-app/guards/roles.guard';
import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put,
  UseGuards
} from '@nestjs/common';
import { Visit } from '@timeslotter/db-reservation-app';
import {
  type BackendChangeVisitData,
  backendChangeVisitDataSchema
} from '@timeslotter/validation-schemas/forms/visit';

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import { VisitService } from './visit.service';

@Controller('reservation-app/visits')
export class VisitController {
  constructor(private visitService: VisitService) {}

  @Get(':id')
  async getVisitById(@Param('id', ParseIntPipe) id: Visit['id']) {
    return await this.visitService.getVisitById(id);
  }

  @Put(':id')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.CLIENT)
  async changeVisitData(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Body(new ZodValidationPipe(backendChangeVisitDataSchema))
    body: BackendChangeVisitData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitService.changeVisitData(
      {
        ...body,
        id
      },
      headers
    );
  }

  @Put(':id/cancel')
  @UseGuards(ReservationAppJwtGuard, RolesGuard)
  @Roles(UserRole.CLIENT)
  async cancelVisit(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitService.cancelVisit(id, headers);
  }
}
