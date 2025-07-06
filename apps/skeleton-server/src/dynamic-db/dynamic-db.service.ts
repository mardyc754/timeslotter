import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';

// TODO: use cache for PrismaClient instances
@Injectable()
export class DynamicDbService {
  private clients = new Map<string, PrismaClient>();

  async getClient(databaseUrl: string): Promise<PrismaClient> {
    if (!databaseUrl) {
      throw new BadRequestException('Database URL is not configured');
    }

    if (!this.clients.has(databaseUrl)) {
      const client = new PrismaClient({
        datasources: {
          db: { url: decrypt(databaseUrl) }
        }
      });
      this.clients.set(databaseUrl, client);
    }
    return this.clients.get(databaseUrl)!;
  }

  onModuleDestroy() {
    for (const client of this.clients.values()) {
      client.$disconnect();
    }
  }
}
