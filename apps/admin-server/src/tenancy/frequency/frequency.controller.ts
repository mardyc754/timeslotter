import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  Put
} from '@nestjs/common';
import { Frequency } from '@timeslotter/db-reservation-app';
import {
  type CreateOrChangeFrequencyData,
  createOrChangeFrequencySchema
} from '@timeslotter/validation-schemas/forms/frequency';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { FrequencyService } from './frequency.service';

@Controller('admin/frequencies')
export class FrequencyController {
  constructor(private readonly frequencyService: FrequencyService) {}

  @Get()
  async getAllFrequencies(@Headers() headers: Record<string, string>) {
    return await this.frequencyService.getAllFrequencies(headers);
  }

  @Get(':id')
  async getFrequencyById(
    @Param('id') id: Frequency['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.frequencyService.getFrequencyById(id, headers);
  }

  @Post()
  async createFrequency(
    @Body(new ZodValidationPipe(createOrChangeFrequencySchema))
    data: CreateOrChangeFrequencyData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.frequencyService.createFrequency(data, headers);
  }

  @Put(':id')
  async updateFrequency(
    @Param('id') id: Frequency['id'],
    @Body() data: CreateOrChangeFrequencyData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.frequencyService.changeFrequencyData(id, data, headers);
  }
}
