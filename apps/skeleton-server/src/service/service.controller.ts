import { DatabaseInfoInterceptor } from '@/database-info/database-info.interceptor';
import { Database } from '@/database-info/database.decorator';
import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  UseInterceptors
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
@UseInterceptors(DatabaseInfoInterceptor)
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Get()
  async getAllServices(
    @Database('subdomain')
    subdomain: string,
    @Query(new ZodValidationPipe(getAllServicesQuerySchema))
    query?: GetAllServicesQueryType
  ) {
    const services = await this.serviceService.getAllServices(subdomain, {
      primaryOnly: query?.primaryOnly,
      includeEmployees: query?.includeEmployees
    });

    return services;
  }

  @Get('busy-hours')
  async getAllServicesBusyHours(
    @Query(new ZodValidationPipe(serviceBusyHoursQuerySchema))
    query: ServiceBusyHoursQueryType,
    @Database('subdomain')
    subdomain: string
  ) {
    const { period, serviceIds, frequency, excludeFrom, excludeTo } = query;

    const services = await this.serviceService.getAllServicesBusyHours(
      subdomain,
      {
        period: period,
        serviceIds: serviceIds
          ? serviceIds.split(',').map((id) => parseInt(id))
          : undefined,
        frequency: frequency as FrequencyValue | undefined,
        excludeFrom: excludeFrom,
        excludeTo: excludeTo
      }
    );

    return services;
  }

  @Get(':id')
  async getServiceById(
    @Param('id', ParseIntPipe) id: number,
    @Database('subdomain')
    subdomain: string
  ) {
    const service = await this.serviceService.getServiceById(id, subdomain);

    if (service !== null) {
      return service;
    } else {
      throw new NotFoundException({
        message: `Service with id=${id} not found`
      });
    }
  }
}
