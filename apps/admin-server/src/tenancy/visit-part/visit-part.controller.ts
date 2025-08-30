import {
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { VisitPart } from '@timeslotter/skeleton-db';

import { VisitPartService } from './visit-part.service';

@Controller('admin/visit-parts')
export class VisitPartController {
  constructor(private visitPartService: VisitPartService) {}

  @Get(':id')
  async getVisitPartById(
    @Param('id', ParseIntPipe) id: VisitPart['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitPartService.getVisitPartById(id, headers);
  }

  @Put(':id/cancel')
  async cancelVisitPart(
    @Param('id', ParseIntPipe) id: VisitPart['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitPartService.cancelVisitPart(id, headers);
  }
}
