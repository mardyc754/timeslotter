import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservationAppDatabaseService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  async createReservationAppDatabase(subdomain: string) {
    return this.apiService.post<string, { subdomain: string }>(
      'databases',
      { subdomain },
      {
        'x-tenant-id': subdomain
      }
    );
  }
}
