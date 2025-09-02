import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import { ServiceExtraRequirement } from '@timeslotter/db-reservation-app';
import { type ParsedCreateServiceExtraRequirementData } from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';

@Injectable()
export class ServiceExtraRequirementsService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  async getAllServiceExtraRequirements(headers?: Record<string, string>) {
    const { data } = await this.apiService.get(
      'service-extra-requirements',
      undefined,
      headers
    );

    return data;
  }

  async createServiceExtraRequirement(
    serviceExtraRequirement: ParsedCreateServiceExtraRequirementData,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.post(
      'service-extra-requirements',
      serviceExtraRequirement,
      headers
    );

    return data;
  }

  async getServiceExtraRequirementById(
    id: ServiceExtraRequirement['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `service-extra-requirements/${id}`,
      undefined,
      headers
    );

    return data;
  }

  async changeServiceExtraRequirement(
    id: ServiceExtraRequirement['id'],
    serviceExtraRequirement: ParsedCreateServiceExtraRequirementData,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.put(
      `service-extra-requirements/${id}`,
      serviceExtraRequirement,
      headers
    );

    return data;
  }
}
