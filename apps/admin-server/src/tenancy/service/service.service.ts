import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import { type Service } from '@timeslotter/db-reservation-app';
import {
  type BackendChangeServiceData,
  type BackendCreateServiceData
} from '@timeslotter/validation-schemas/forms/service';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class ServiceService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  public async getServiceById(
    id: Service['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `services/${id}`,
      undefined,
      headers
    );
    return data;
  }

  public async getAllServices(
    options?: Partial<AllServicesQueryOptions>,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      'services',
      {
        params: options
      },
      headers
    );

    return data;
  }

  // admin only
  public async createService(
    data: BackendCreateServiceData,
    headers?: Record<string, string>
  ) {
    const { data: createdServiceData } = await this.apiService.post(
      'services/',
      data,
      headers
    );

    return createdServiceData;
  }

  public async changeServiceData(
    id: Service['id'],
    data: BackendChangeServiceData,
    headers?: Record<string, string>
  ) {
    const { data: changedServiceData } = await this.apiService.put(
      `services/${id}`,
      data,
      headers
    );
    return changedServiceData;
  }

  public async deleteService(
    id: Service['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.delete(`/services/${id}`, headers);

    return data;
  }
}
