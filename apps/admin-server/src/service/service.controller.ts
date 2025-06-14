import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UsePipes
} from '@nestjs/common';
import { Query } from '@nestjs/common';
import { Service } from '@timeslotter/skeleton-db';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  ServiceBusyHoursQueryType,
  serviceBusyHoursQuerySchema
} from '@/schemas/service';
import {
  ChangeServiceData,
  CreateServiceData,
  GetAllServicesQueryType,
  changeServiceDataSchema,
  createServiceSchema,
  getAllServicesQuerySchema
} from '@/schemas/service';

import { ServiceService } from './service.service';

@Controller('services')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Get()
  @UsePipes(new ZodValidationPipe(getAllServicesQuerySchema))
  async getAllServices(@Query() query?: GetAllServicesQueryType) {
    return await this.serviceService.getAllServices(query);
  }

  @Get('busy-hours')
  @UsePipes(new ZodValidationPipe(serviceBusyHoursQuerySchema))
  async getAllServicesBusyHours(@Query() query: ServiceBusyHoursQueryType) {
    return await this.serviceService.getAllServicesBusyHours(query);
  }

  @Get(':id')
  async getServiceById(@Param('id', ParseIntPipe) id: number) {
    return await this.serviceService.getServiceById(id);
  }

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createServiceSchema))
  async createService(@Body() body: CreateServiceData) {
    return await this.serviceService.createService(body);
  }

  @Put(':id')
  async changeServiceData(
    @Param('id', ParseIntPipe) id: Service['id'],
    @Body(new ZodValidationPipe(changeServiceDataSchema))
    body: ChangeServiceData
  ) {
    return await this.serviceService.changeServiceData(id, body);
  }
}
