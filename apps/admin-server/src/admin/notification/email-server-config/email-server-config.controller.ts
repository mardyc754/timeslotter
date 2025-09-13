import { PrismaClientExceptionFilter } from '@/prisma/prisma-client-exception.filter';
import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Put,
  UseFilters
} from '@nestjs/common';
import { Company } from '@timeslotter/db-admin';
import {
  type EmailServerData,
  emailServerDataSchema
} from '@timeslotter/validation-schemas/forms/email';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { EmailServerConfigService } from './email-server-config.service';

@UseFilters(PrismaClientExceptionFilter)
@Controller('admin/email-server-config')
export class EmailServerConfigController {
  constructor(private emailServerConfigService: EmailServerConfigService) {}

  @Put('/:id')
  async createOrUpdateEmailServerConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(emailServerDataSchema))
    body: EmailServerData
  ) {
    return await this.emailServerConfigService.createOrUpdateEmailServerConfig(
      id,
      body
    );
  }

  @Delete('/:id')
  async deleteEmailServerConfig(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.emailServerConfigService.deleteEmailServerConfig(id);
  }
}
