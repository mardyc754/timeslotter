import { Roles } from '@/reservation-app/decorators/roles.decorator';
import { RolesGuard } from '@/reservation-app/guards/roles.guard';
import { SkeletonJwtGuard } from '@/reservation-app/guards/skeleton-jwt.guard';
import {
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put,
  UseGuards
} from '@nestjs/common';
import { VisitPart } from '@timeslotter/db-reservation-app';

import { UserRole } from '@/common/constants';

import { VisitPartService } from './visit-part.service';

@Controller('reservation-app/visit-parts')
@UseGuards(SkeletonJwtGuard) // Assuming JwtGuard is imported from the correct path
export class VisitPartController {
  constructor(private visitPartService: VisitPartService) {}

  @Get(':id')
  async getVisitPartById(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.visitPartService.getVisitPartById(id);
  }

  @Put(':id/cancel')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYEE)
  async cancelVisitPart(
    @Param('id', ParseIntPipe) id: VisitPart['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitPartService.cancelVisitPart(id, headers);
  }
}
