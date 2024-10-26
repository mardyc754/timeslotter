import {
  BadRequestException,
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  ParseIntPipe,
  Put,
  UsePipes
} from '@nestjs/common';
import { Visit } from '@prisma/client';

import { RequestError } from '@/errors/RequestError';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { ChangeVisitData, changeVisitDataSchema } from '@/schemas/visit';

import { VisitService } from './visit.service';

@Controller('visits')
export class VisitController {
  constructor(private visitService: VisitService) {}

  @Get(':id')
  async getVisitById(@Param('id', ParseIntPipe) id: Visit['id']) {
    try {
      const visit = await this.visitService.getVisitById(id);
      if (!visit) {
        throw new NotFoundException({
          message: `Visit with id=${id} not found`
        });
      }
      return visit;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({ message: 'Error when finding visit' });
    }
  }

  @Put(':id')
  @UsePipes(new ZodValidationPipe(changeVisitDataSchema))
  async changeVisitData(
    @Param('id', ParseIntPipe) id: Visit['id'],
    @Body() body: ChangeVisitData
  ) {
    try {
      const visit = await this.visitService.changeVisitData({
        ...body,
        id
      });

      if (!visit) {
        throw new NotFoundException({
          message: `Visit with id=${id} not found`
        });
      }

      return visit;
    } catch (error) {
      if (error instanceof RequestError) {
        throw new BadRequestException({ message: error.message });
      }
      throw new InternalServerErrorException({
        message: 'Unexpected error occured'
      });
    }
  }

  @Put(':id/cancel')
  async cancelVisit(@Param('id', ParseIntPipe) id: Visit['id']) {
    try {
      const visit = await this.visitService.cancelVisit(id);

      if (!visit) {
        throw new NotFoundException({
          message: `Visit with id=${id} not found`
        });
      }

      return visit;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      throw new BadRequestException({
        message: 'Error when canceling the visit'
      });
    }
  }
}
