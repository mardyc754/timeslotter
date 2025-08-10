import { Controller, Get, Headers } from '@nestjs/common';

import { FrequencyService } from './frequency.service';

@Controller('frequencies')
export class FrequencyController {
  constructor(private readonly frequencyService: FrequencyService) {}

  @Get()
  async getAllFrequencies(@Headers() headers: Record<string, string>) {
    return await this.frequencyService.getAllFrequencies(headers);
  }
}
