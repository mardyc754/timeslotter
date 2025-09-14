import { AdminApiService } from '@/external-api/admin-api/admin-api.service';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { BookingRules } from '@timeslotter/validation-schemas/api/company';

import { CacheService } from '@/common/cache/cache.service';
import type { AggregatedByTenantIdRequest } from '@/common/types';

@Injectable()
export class BookingRulesService {
  private readonly logger = new Logger(BookingRulesService.name);

  constructor(
    private readonly adminApiService: AdminApiService,
    private readonly cacheService: CacheService,
    @Inject(REQUEST)
    private readonly request: AggregatedByTenantIdRequest
  ) {}

  async getBookingRules(headers?: Record<string, string>) {
    const tenantId = this.request.tenantId;

    if (!tenantId) {
      throw new InternalServerErrorException(`No tenant ID found in request`);
    }

    const cacheKey = `booking-rules:${tenantId}`;
    const bookingRules =
      await this.cacheService.getOrSetDynamically<BookingRules | null>(
        cacheKey,
        async () => {
          this.logger.debug(
            `Fetching booking rules for company ID: ${tenantId}`
          );

          const { data } = await this.adminApiService.get<BookingRules | null>(
            `booking-rules/${tenantId}`,
            undefined,
            headers
          );
          return data;
        }
        // 3600 * 1000
      );

    if (!bookingRules) {
      throw new InternalServerErrorException(
        `No booking rules found for company ID: ${tenantId}`
      );
    }

    return bookingRules;
  }
}
