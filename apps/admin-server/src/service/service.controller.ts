import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UsePipes
} from '@nestjs/common';
import { Query } from '@nestjs/common';
import { FrequencyValue, Service } from '@prisma/client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  ServiceBusyHoursQueryType,
  serviceBusyHoursQuerySchema
} from '@/schemas/typesOfCleaning';
import {
  ChangeServiceData,
  CreateServiceData,
  GetAllServicesQueryType,
  changeServiceDataSchema,
  createServiceSchema,
  getAllServicesQuerySchema
} from '@/schemas/typesOfCleaning';

import { ServiceService } from './service.service';

@Controller('services')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Get()
  @UsePipes(new ZodValidationPipe(getAllServicesQuerySchema))
  async getAllServices(@Query() query?: GetAllServicesQueryType) {
    try {
      const services = await this.serviceService.getAllServices({
        primaryOnly: query?.primaryOnly,
        includeEmployees: query?.includeEmployees
      });

      return services;
    } catch (err) {
      console.error(err);
      throw new BadRequestException({
        message: 'Error when fetching all services'
      });
    }
  }

  @Get('busy-hours')
  @UsePipes(new ZodValidationPipe(serviceBusyHoursQuerySchema))
  async getAllServicesBusyHours(@Query() query: ServiceBusyHoursQueryType) {
    const { period, serviceIds, frequency, excludeFrom, excludeTo } = query;
    try {
      const services = await this.serviceService.getAllServicesBusyHours({
        period: period,
        serviceIds: serviceIds
          ? serviceIds.split(',').map((id) => parseInt(id))
          : undefined,
        frequency: frequency as FrequencyValue | undefined,
        excludeFrom: excludeFrom,
        excludeTo: excludeTo
      });

      return services;
    } catch (err) {
      throw new BadRequestException({
        message: `Error when fetching all services busy hours`
      });
    }
  }

  @Get(':id')
  async getServiceById(@Param('id', ParseIntPipe) id: number) {
    try {
      const service = await this.serviceService.getServiceById(id);

      if (service !== null) {
        return service;
      } else {
        throw new NotFoundException({
          message: `Service with id=${id} not found`
        });
      }
    } catch (err) {
      console.error(err);
      throw new BadRequestException({
        message: 'Error when fetching service by id'
      });
    }
  }

  // TODO: [Move to admin panel app]
  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createServiceSchema))
  async createService(@Body() body: CreateServiceData) {
    try {
      const service = await this.serviceService.createService(body);
      return service;
    } catch (err) {
      throw new BadRequestException({
        message: 'Error when creating a new service'
      });
    }
  }

  @Put(':id')
  @UsePipes(new ZodValidationPipe(changeServiceDataSchema))
  async changeServicePrice(
    @Param('id', ParseIntPipe) id: Service['id'],
    @Body() body: ChangeServiceData
  ) {
    const { unit } = body;

    try {
      const service = await this.serviceService.changeServicePrice(id, {
        unit
      });

      return service;
    } catch (err) {
      throw new BadRequestException({
        message: "Error when changing service's price"
      });
    }
  }
}
