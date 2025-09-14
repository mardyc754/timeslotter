import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import { VisitPart } from '@timeslotter/db-reservation-app';

@Injectable()
export class VisitPartService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  public async getVisitPartById(
    id: VisitPart['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `visit-parts/${id}`,
      undefined,
      headers
    );

    return data;
  }

  public async cancelVisitPart(
    id: VisitPart['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.put(
      `visit-parts/${id}/cancel`,
      undefined,
      headers
    );

    return data;
  }
}
