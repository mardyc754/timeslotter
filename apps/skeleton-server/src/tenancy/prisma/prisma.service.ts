import { BadRequestException, Injectable } from '@nestjs/common';
import { decrypt } from '@timeslotter/cryptography';
import { PrismaClient } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { CacheService } from '@/common/cache/cache.service';
import { DatabaseInfo } from '@/common/types';

import { CompanyService } from '../company/company.service';

@Injectable()
export class PrismaService {
  constructor(
    private readonly cacheService: CacheService,
    private readonly companyService: CompanyService
  ) {}

  private clients = new Map<string, PrismaClient>();

  async getPrismaClient(
    subdomain: Company['subdomain']
  ): Promise<PrismaClient> {
    if (!subdomain) {
      throw new BadRequestException('Database URL is not configured');
    }

    if (this.clients.has(subdomain)) {
      return this.clients.get(subdomain)!;
    }

    const cachedDatabaseInfo =
      await this.cacheService.getOrSetDynamically<DatabaseInfo>(
        `database-url:${subdomain}`,
        async () => {
          const data = await this.companyService.getDatabaseUrl(subdomain);
          return data;
        }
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

    return this.clients.get(subdomain)!;
  }

  onModuleDestroy() {
    for (const client of this.clients.values()) {
      client.$disconnect();
    }
  }
}
