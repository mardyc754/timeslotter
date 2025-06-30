import { Injectable } from '@nestjs/common';
import { VisitPart } from '@timeslotter/skeleton-db';

import { ApiService } from '../api/api.service';

@Injectable()
export class VisitPartService {
  constructor(private readonly apiService: ApiService) {}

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
