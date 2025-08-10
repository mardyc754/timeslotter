import { AdminApiService } from '@/admin-api/admin-api.service';
import { Injectable, Logger } from '@nestjs/common';
import { BookingRules } from '@timeslotter/validation-schemas/api/company';

import { CacheService } from '@/common/cache/cache.service';

@Injectable()
export class BookingRulesService {
  private readonly logger = new Logger(BookingRulesService.name);

  constructor(
    private readonly adminApiService: AdminApiService,
    private readonly cacheService: CacheService
  ) {}

  async getBookingRulesByTenantId(
    tenantId: string,
    headers?: Record<string, string>
  ) {
    const cacheKey = `booking-rules:${tenantId}`;
    return await this.cacheService.getOrSetDynamically<BookingRules | null>(
      cacheKey,
      async () => {
        this.logger.debug(`Fetching booking rules for company ID: ${tenantId}`);

        const { data } = await this.adminApiService.get<BookingRules | null>(
          `booking-rules/${tenantId}`,
          undefined,
          headers
        );
        return data;
      }
    );
  }
}
