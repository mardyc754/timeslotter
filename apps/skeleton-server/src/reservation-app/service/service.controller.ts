import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe
} from '@nestjs/common';
import { Query } from '@nestjs/common';
import {
  type GetAllServicesQueryType,
  type ServiceBusyHoursQueryType,
  getAllServicesQuerySchema,
  serviceBusyHoursQuerySchema
} from '@timeslotter/validation-schemas/forms/service';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { ServiceService } from './service.service';

@Controller('reservation-app/services')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Get()
  async getAllServices(
    @Query(new ZodValidationPipe(getAllServicesQuerySchema))
    query?: GetAllServicesQueryType
  ) {
    const services = await this.serviceService.getAllServices({
      primaryOnly: query?.primaryOnly,
      includeEmployees: query?.includeEmployees
    });

    return services;
  }

  @Get('busy-hours')
  async getAllServicesBusyHours(
    @Query(new ZodValidationPipe(serviceBusyHoursQuerySchema))
    query: ServiceBusyHoursQueryType
  ) {
    const {
      period,
      serviceIds,
      reoccurrence,
      reoccurrenceType,
      excludeFrom,
      excludeTo
    } = query;

    const services = await this.serviceService.getAllServicesBusyHours({
      period: period,
      serviceIds: serviceIds
        ? serviceIds.split(',').map((id) => parseInt(id))
        : undefined,
      reoccurrence: parseInt(reoccurrence ?? '1'),
      reoccurrenceType: reoccurrenceType ?? undefined,
      excludeFrom: excludeFrom,
      excludeTo: excludeTo
    });

    return services;
  }

  @Get(':id')
  async getServiceById(@Param('id', ParseIntPipe) id: number) {
    const service = await this.serviceService.getServiceById(id);

    if (service !== null) {
      return service;
    } else {
      throw new NotFoundException({
        message: `Service with id=${id} not found`
      });
    }
  }
}
