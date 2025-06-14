import { Roles } from '@/user/auth/decorators/roles.decorator';
import { JwtGuard } from '@/user/auth/guards/jwt.guard';
import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put,
  UseGuards
} from '@nestjs/common';
import { VisitPart } from '@prisma/client';

import { UserRole } from '@/common/constants';

import { VisitPartService } from './visit-part.service';

@Controller('visit-parts')
@UseGuards(JwtGuard) // Assuming JwtGuard is imported from the correct path
export class VisitPartController {
  constructor(private visitPartService: VisitPartService) {}

  @Get(':id')
  async getVisitPartById(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.visitPartService.getVisitPartById(id);
  }

  @Put(':id/cancel')
  @Roles(UserRole.EMPLOYEE)
  async cancelVisitPart(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.visitPartService.cancelVisitPart(id);
  }
}
