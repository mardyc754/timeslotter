import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe
} from '@nestjs/common';
import { Query } from '@nestjs/common';
import { FrequencyValue } from '@prisma/client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  ServiceBusyHoursQueryType,
  serviceBusyHoursQuerySchema
} from '@/schemas/service';
import {
  GetAllServicesQueryType,
  getAllServicesQuerySchema
} from '@/schemas/service';

import { ServiceService } from './service.service';

@Controller('services')
// @Controller({ path: 'services', scope: Scope.REQUEST })
// @UseInterceptors(DatabaseInfoInterceptor)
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
    const { period, serviceIds, frequency, excludeFrom, excludeTo } = query;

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
