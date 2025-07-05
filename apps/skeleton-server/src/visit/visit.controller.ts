import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { Visit } from '@prisma/client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { ChangeVisitData, changeVisitDataSchema } from '@/schemas/visit';

import { VisitService } from './visit.service';

@Controller('visits')
export class VisitController {
  constructor(private visitService: VisitService) {}

  @Get(':id')
  async getVisitById(@Param('id', ParseIntPipe) id: Visit['id']) {
    return await this.visitService.getVisitById(id);
  }

  @Put(':id')
  async changeVisitData(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Body(new ZodValidationPipe(changeVisitDataSchema)) body: ChangeVisitData,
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
  async cancelVisit(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.visitService.cancelVisit(id, headers);
  }
}
