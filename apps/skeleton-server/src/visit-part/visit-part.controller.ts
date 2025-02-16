import { EmailService } from '@/email/email.service';
import { Controller, Get, Param, ParseIntPipe, Put } from '@nestjs/common';
import { VisitPart } from '@prisma/client';

import { VisitPartService } from './visit-part.service';

@Controller('visit-parts')
export class VisitPartController {
  constructor(
    private visitPartService: VisitPartService,
    private emailService: EmailService
  ) {}

  @Get(':id')
  async getVisitPartById(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.visitPartService.getVisitPartById(id);
  }

  @Put(':id/cancel')
  async cancelVisitPart(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    const { service, clientEmail, ...visitPart } =
      await this.visitPartService.cancelVisitPart(id);

    this.emailService.informEmployeeAboutCanceledVisitPart(
      visitPart.employee.email,
      { service, ...visitPart }
    );

    this.emailService.informClientAboutCanceledVisitPart(clientEmail, {
      service,
      ...visitPart
    });

    return visitPart;
  }
}
