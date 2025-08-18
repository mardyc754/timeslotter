import { Injectable } from '@nestjs/common';

import { ApiService } from '../api/api.service';

@Injectable()
export class FrequencyService {
  constructor(private readonly apiService: ApiService) {}

  public async getAllFrequencies(headers?: Record<string, string>) {
    const { data } = await this.apiService.get(
      'frequencies',
      undefined,
      headers
    );

    return data;
  }
}
