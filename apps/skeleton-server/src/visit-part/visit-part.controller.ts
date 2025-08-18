import { Roles } from '@/user/auth/decorators/roles.decorator';
import { RolesGuard } from '@/user/auth/guards/roles.guard';
import { SkeletonJwtGuard } from '@/user/auth/guards/skeleton-jwt.guard';
import {
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put,
  UseGuards
} from '@nestjs/common';
import { VisitPart } from '@timeslotter/skeleton-db';

import { UserRole } from '@/common/constants';

import { VisitPartService } from './visit-part.service';

@Controller('visit-parts')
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
