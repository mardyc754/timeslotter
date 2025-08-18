import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import { Frequency, PrismaClient } from '@timeslotter/skeleton-db';
import { CreateOrChangeFrequencyData } from '@timeslotter/validation-schemas/forms/frequency';

@Injectable()
export class AdminFrequencyService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  async getAllFrequencies() {
    return await this.prisma.frequency.findMany();
  }

  async getFrequencyById(id: Frequency['id']) {
    return await this.prisma.frequency.findUnique({
      where: { id }
    });
  }

  async createFrequency(data: CreateOrChangeFrequencyData) {
    return await this.prisma.frequency.create({
      data: {
        ...data,
        discountPercentage: data.discountPercentage ?? 0
      }
    });
  }

  async changeFrequencyData(
    id: Frequency['id'],
    data: CreateOrChangeFrequencyData
  ) {
    return await this.prisma.frequency.update({
      where: { id },
      data: {
        ...data,
        discountPercentage: data.discountPercentage ?? 0
      }
    });
  }
}
