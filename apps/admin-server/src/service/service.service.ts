import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { type Service } from '@timeslotter/skeleton-db';
import { catchError, firstValueFrom } from 'rxjs';

import {
  ChangeServiceData,
  CreateServiceData,
  ServiceBusyHoursQueryType
} from '@/schemas/service';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class ServiceService {
  constructor(private readonly httpService: HttpService) {}

  public async getServiceById(id: Service['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/services/${id}`)
        .pipe(
          catchError((error) => {
            console.error(`Error fetching service by ID: ${error.message}`);
            throw new BadRequestException('Failed to fetch service by ID');
          })
        )
    );
    return data;
  }

  public async getAllServices(options?: Partial<AllServicesQueryOptions>) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/services`, {
          params: options
        })
        .pipe(
          catchError((error) => {
            console.error(`Error fetching services: ${error.message}`);
            throw new BadRequestException('Failed to fetch services');
          })
        )
    );

    return data;
  }

  // admin only
  public async createService(data: CreateServiceData) {
    const { data: createdServiceData } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/services`, { data })

        .pipe(
          catchError((error) => {
            console.error(`Error creating service: ${error.message}`);
            throw new BadRequestException('Failed to create service');
          })
        )
    );
    return createdServiceData;
  }

  // admin only
  public async changeServiceData(id: Service['id'], data: ChangeServiceData) {
    const { data: changedServiceData } = await firstValueFrom(
      this.httpService
        .put(`${process.env.SKELETON_BACKEND_URL}/services/${id}`, data)
        .pipe(
          catchError((error) => {
            console.error(`Error changing service data: ${error.message}`);
            throw new BadRequestException('Failed to change service data');
          })
        )
    );
    return changedServiceData;
  }

  public async getAllServicesBusyHours(options?: ServiceBusyHoursQueryType) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/services/busy-hours`, {
          params: options
        })
        .pipe(
          catchError((error) => {
            console.error(`Error fetching busy hours: ${error.message}`);
            throw new BadRequestException('Failed to fetch busy hours');
          })
        )
    );
    return data;
  }

  public async deleteService(id: Service['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .delete(process.env.SKELETON_BACKEND_URL + `/services/${id}`)
        .pipe(
          catchError((error) => {
            console.error(`Error deleting service: ${error.message}`);
            throw new BadRequestException('Failed to delete service');
          })
        )
    );

    return data;
  }
}
