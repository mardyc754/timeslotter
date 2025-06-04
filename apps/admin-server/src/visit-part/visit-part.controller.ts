import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { VisitPart } from '@prisma/admin-client';

import { VisitPartService } from './visit-part.service';

@Controller('visit-parts')
export class VisitPartController {
  constructor(private visitPartService: VisitPartService) {}

  @Get(':id')
  async getVisitPartById(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    try {
      const visitPart = await this.visitPartService.getVisitPartById(id);

      if (!visitPart) {
        throw new NotFoundException({
          message: `Visit part with id=${id} not found`
        });
      }

      return visitPart;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: `Error when getting visit part by id`
      });
    }
  }

  @Put(':id/cancel')
  async cancelVisitPart(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    try {
      const visitPart = await this.visitPartService.cancelVisitPart(id);

      if (!visitPart) {
        throw new NotFoundException({
          message: `Visit part with id=${id} not found`
        });
      }

      return visitPart;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: `Error when cancelling visit part`
      });
    }
  }
}
