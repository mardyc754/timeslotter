import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put
} from '@nestjs/common';
import { ServiceExtraRequirement } from '@timeslotter/db-reservation-app';
import {
  type ParsedCreateServiceExtraRequirementData,
  parsedCreateServiceExtraRequirementSchema
} from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { ServiceExtraRequirementsService } from './service-extra-requirements.service';

@Controller('admin/service-extra-requirements')
export class ServiceExtraRequirementsController {
  constructor(
    private serviceExtraRequirementsService: ServiceExtraRequirementsService
  ) {}

  @Get()
  async getAllServiceExtraRequirements(
    @Headers() headers: Record<string, string>
  ) {
    return await this.serviceExtraRequirementsService.getAllServiceExtraRequirements(
      headers
    );
  }

  @Post()
  @HttpCode(201)
  async createServiceExtraRequirement(
    @Body(new ZodValidationPipe(parsedCreateServiceExtraRequirementSchema))
    body: ParsedCreateServiceExtraRequirementData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.serviceExtraRequirementsService.createServiceExtraRequirement(
      body,
      headers
    );
  }

  @Get(':id')
  async getServiceExtraRequirementById(
    @Param('id', ParseIntPipe) id: ServiceExtraRequirement['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.serviceExtraRequirementsService.getServiceExtraRequirementById(
      id,
      headers
    );
  }

  @Put(':id')
  async changeServiceExtraRequirement(
    @Param('id', ParseIntPipe) id: ServiceExtraRequirement['id'],
    @Body(new ZodValidationPipe(parsedCreateServiceExtraRequirementSchema))
    body: ParsedCreateServiceExtraRequirementData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.serviceExtraRequirementsService.changeServiceExtraRequirement(
      id,
      body,
      headers
    );
  }
}
