import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Put,
  UseFilters
} from '@nestjs/common';
import { Company } from '@prisma/admin-client';

import { PrismaClientExceptionFilter } from '@/common/prisma-client-exception.filter';
import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  EmailServerConfigUpsert,
  emailServerConfigUpsertSchema
} from '@/schemas/company';

import { EmailServerConfigService } from './email-server-config.service';

@UseFilters(PrismaClientExceptionFilter)
@Controller('email-server-config')
export class EmailServerConfigController {
  constructor(private emailServerConfigService: EmailServerConfigService) {}

  @Put('/:id')
  async createOrUpdateEmailServerConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(emailServerConfigUpsertSchema))
    body: EmailServerConfigUpsert
  ) {
    return await this.emailServerConfigService.createOrUpdateEmailServerConfig(
      id,
      body
    );
  }
}
