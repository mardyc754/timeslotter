import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import { Frequency } from '@timeslotter/db-reservation-app';
import { CreateOrChangeFrequencyData } from '@timeslotter/validation-schemas/forms/frequency';

@Injectable()
export class FrequencyService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  public async getAllFrequencies(headers?: Record<string, string>) {
    const { data } = await this.apiService.get(
      'frequencies',
      undefined,
      headers
    );

    return data;
  }

  public async getFrequencyById(
    frequencyId: Frequency['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `frequencies/${frequencyId}`,
      undefined,
      headers
    );

    return data;
  }

  public async createFrequency(
    data: CreateOrChangeFrequencyData,
    headers?: Record<string, string>
  ) {
    const { data: createdData } = await this.apiService.post(
      'frequencies',
      data,
      headers
    );
    return createdData;
  }

  public async changeFrequencyData(
    id: Frequency['id'],
    data: CreateOrChangeFrequencyData,
    headers?: Record<string, string>
  ) {
    const { data: updatedData } = await this.apiService.put(
      `frequencies/${id}`,
      data,
      headers
    );
    return updatedData;
  }
}
