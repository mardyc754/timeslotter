import { BadRequestException, Injectable } from '@nestjs/common';
import { Manager } from '@prisma/admin-client';
import { createPrismaClient } from '@timeslotter/skeleton-db';

import { PrismaService } from '@/common/prisma.service';

type SkeletonPrismaClient = ReturnType<typeof createPrismaClient>;

@Injectable()
export class DynamicDbService {
  private clients = new Map<string, SkeletonPrismaClient>();

  constructor(private prisma: PrismaService) {}

  async getClient(userId: Manager['id']): Promise<SkeletonPrismaClient> {
    // TODO: Receive database URL from the user or configuration
    // but this url should be generated after creating an user account
    // const databaseUrl = this.prisma.manager.findFirst({
    //   where: { id: userId },
    //   select: { databaseUrl: true }
    // });
    const databaseUrl = process.env.SKELETON_DATABASE_URL || '';
    if (!databaseUrl) {
      throw new BadRequestException('Database URL is not configured');
    }

    if (!this.clients.has(databaseUrl)) {
      const client = createPrismaClient({
        datasources: {
          db: { url: databaseUrl }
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
