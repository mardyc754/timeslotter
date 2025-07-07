import { DatabaseInfo } from '@/company/types';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';
import { Cache } from 'cache-manager';

import { Company } from '@/schemas/company';

@Injectable()
export class DynamicDbService {
  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  private clients = new Map<string, PrismaClient>();

  async getClient(subdomain: Company['subdomain']): Promise<PrismaClient> {
    if (!subdomain) {
      throw new BadRequestException('Database URL is not configured');
    }

    if (!this.clients.has(subdomain)) {
      const cachedDatabaseInfo = await this.cacheManager.get<DatabaseInfo>(
        `database-url:${subdomain}`
      );

      if (!cachedDatabaseInfo) {
        throw new BadRequestException(
          `Database URL for subdomain "${subdomain}" not found in cache`
        );
      }

      const client = new PrismaClient({
        datasources: {
          db: { url: decrypt(cachedDatabaseInfo.databaseUrl) }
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
