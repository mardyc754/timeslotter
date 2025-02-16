import { EmailService } from '@/email/email.service';
import {
  Body,
  Controller,
  Get,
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
  constructor(
    private visitService: VisitService,
    private emailService: EmailService
  ) {}

  @Get(':id')
  async getVisitById(@Param('id', ParseIntPipe) id: Visit['id']) {
    return await this.visitService.getVisitById(id);
  }

  @Put(':id')
  async changeVisitData(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Body(new ZodValidationPipe(changeVisitDataSchema)) body: ChangeVisitData
  ) {
    const { oldVisit, visit } = await this.visitService.changeVisitData({
      ...body,
      id
    });

    this.emailService.informClientAboutVisitDataChange(
      visit.reservation.client.email,
      oldVisit,
      visit
    );

    this.emailService.informEmployeesAboutVisitDataChange(oldVisit, visit);

    return visit;
  }

  @Put(':id/cancel')
  async cancelVisit(@Param('id', ParseIntPipe) id: Visit['id']) {
    const visit = await this.visitService.cancelVisit(id);

    this.emailService.informClientAboutVisitStatusChange(
      visit.reservation.client.email,
      visit
    );

    this.emailService.informEmployeesAboutVisitStatusChange(visit);

    return visit;
  }
}
