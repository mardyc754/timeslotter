import { Roles } from '@/user/auth/decorators/roles.decorator';
import { RolesGuard } from '@/user/auth/guards/roles.guard';
import { SkeletonJwtGuard } from '@/user/auth/guards/skeleton-jwt.guard';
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
import { Visit } from '@timeslotter/skeleton-db';
import {
  type BackendChangeVisitData,
  changeVisitDataSchema
} from '@timeslotter/validation-schemas/forms/visit';

import { UserRole } from '@/common/constants';
import { ZodValidationPipe } from '@/common/zod.pipe';

import { VisitService } from './visit.service';

@Controller('visits')
export class VisitController {
  constructor(private visitService: VisitService) {}

  @Get(':id')
  async getVisitById(@Param('id', ParseIntPipe) id: Visit['id']) {
    return await this.visitService.getVisitById(id);
  }

  @Put(':id')
  @UseGuards(SkeletonJwtGuard, RolesGuard)
  @Roles(UserRole.CLIENT)
  async changeVisitData(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Body(new ZodValidationPipe(changeVisitDataSchema))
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
  @UseGuards(SkeletonJwtGuard, RolesGuard)
  @Roles(UserRole.CLIENT)
  async cancelVisit(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitService.cancelVisit(id, headers);
  }
}
