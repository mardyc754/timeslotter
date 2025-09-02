import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import { DatabaseConfig } from '@timeslotter/db-admin';

@Injectable()
export class LookupTableService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  public async getAllNotificationEvents(headers?: Record<string, string>) {
    const { data } = await this.apiService.get(
      `lookup-tables/notification-events`,
      undefined,
      headers
    );

    return data;
  }

  public async fillLookupTablesWithData(
    databaseConfigId: DatabaseConfig['id'],
    subdomain: string,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.post(
      `lookup-tables`,
      // since company is not inserted to the database yet,
      // we need to pass subdomain in the request body
      { subdomain, databaseConfigId },
      headers
    );

    return data;
  }
}
