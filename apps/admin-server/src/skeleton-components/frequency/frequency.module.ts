import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { FrequencyController } from './frequency.controller';
import { FrequencyService } from './frequency.service';

@Module({
  imports: [ApiModule],
  providers: [FrequencyService],
  controllers: [FrequencyController]
})
export class FrequencyModule {}
