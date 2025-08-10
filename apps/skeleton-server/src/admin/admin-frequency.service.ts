import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import { PrismaClient } from '@timeslotter/skeleton-db';

@Injectable()
export class AdminFrequencyService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  async getAllFrequencies() {
    return await this.prisma.frequency.findMany();
  }
}
