import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UsePipes
} from '@nestjs/common';
import { Query } from '@nestjs/common';
import { Service } from '@timeslotter/db-reservation-app';
import {
  type BackendChangeServiceData,
  type BackendCreateServiceData,
  type GetAllServicesQueryType,
  backendChangeServiceDataSchema,
  backendCreateServiceSchema,
  getAllServicesQuerySchema
} from '@timeslotter/validation-schemas/forms/service';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { ServiceService } from './service.service';

@Controller('admin/services')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Get()
  @UsePipes(new ZodValidationPipe(getAllServicesQuerySchema))
  async getAllServices(
    @Headers() headers: Record<string, string>,
    @Query() query?: GetAllServicesQueryType
  ) {
    return await this.serviceService.getAllServices(query, headers);
  }

  @Get(':id')
  async getServiceById(
    @Headers() headers: Record<string, string>,
    @Param('id', ParseIntPipe) id: number
  ) {
    return await this.serviceService.getServiceById(id, headers);
  }

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(backendCreateServiceSchema))
  async createService(
    @Body() body: BackendCreateServiceData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.serviceService.createService(body, headers);
  }

  @Put(':id')
  async changeServiceData(
    @Headers() headers: Record<string, string>,
    @Param('id', ParseIntPipe) id: Service['id'],
    @Body(new ZodValidationPipe(backendChangeServiceDataSchema))
    body: BackendChangeServiceData
  ) {
    return await this.serviceService.changeServiceData(id, body, headers);
  }
}
