import { Controller, Get, Param, ParseIntPipe, Put } from '@nestjs/common';
import { VisitPart } from '@prisma/admin-client';

import { VisitPartService } from './visit-part.service';

@Controller('visit-parts')
export class VisitPartController {
  constructor(private visitPartService: VisitPartService) {}

  @Get(':id')
  async getVisitPartById(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.visitPartService.getVisitPartById(id);
  }

  @Put(':id/cancel')
  async cancelVisitPart(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.visitPartService.cancelVisitPart(id);
  }
}
