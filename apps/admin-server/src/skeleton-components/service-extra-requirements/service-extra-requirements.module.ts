import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { ServiceExtraRequirementsController } from './service-extra-requirements.controller';
import { ServiceExtraRequirementsService } from './service-extra-requirements.service';

@Module({
  imports: [ApiModule],
  providers: [ServiceExtraRequirementsService],
  controllers: [ServiceExtraRequirementsController]
})
export class ServiceExtraRequirementsModule {}
