import { CompanyService } from '@/company/company.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { decrypt } from '@timeslotter/cryptography';
import { PrismaClient } from '@timeslotter/skeleton-db';
import { Company } from '@timeslotter/validation-schemas/api/company';
import type { Cache } from 'cache-manager';

import { DatabaseInfo } from '@/common/types';

@Injectable()
export class TenantService {
  constructor(
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly companyService: CompanyService
  ) {}

  private clients = new Map<string, PrismaClient>();

  async getPrismaClient(
    subdomain: Company['subdomain']
  ): Promise<PrismaClient> {
    if (!subdomain) {
      throw new BadRequestException('Database URL is not configured');
    }

    if (!this.clients.has(subdomain)) {
      const cachedDatabaseInfo = await this.cacheManager.get<DatabaseInfo>(
        `database-url:${subdomain}`
      );

      let databaseUrl: string | undefined = cachedDatabaseInfo?.databaseUrl;

      if (!databaseUrl) {
        databaseUrl = (await this.companyService.getDatabaseUrl(subdomain))
          .databaseUrl;
      }

      const client = new PrismaClient({
        datasources: {
          db: { url: decrypt(databaseUrl) }
        }
      });
      this.clients.set(subdomain, client);
    }
    return this.clients.get(subdomain)!;
  }

  onModuleDestroy() {
    for (const client of this.clients.values()) {
      client.$disconnect();
    }
  }
}
