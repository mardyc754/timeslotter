import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Frequency, PrismaClient } from '@timeslotter/db-reservation-app';
import { CreateOrChangeFrequencyData } from '@timeslotter/validation-schemas/forms/frequency';

import { type AggregatedByTenantIdRequest } from '@/common/types';

import { StripeCouponService } from './stripe-coupon.service';

@Injectable()
export class AdminFrequencyService {
  constructor(
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    @Inject(REQUEST) private readonly req: AggregatedByTenantIdRequest,
    private readonly stripeCouponService: StripeCouponService
  ) {}

  async getAllFrequencies() {
    return await this.prisma.frequency.findMany();
  }

  async getFrequencyById(id: Frequency['id']) {
    return await this.prisma.frequency.findUnique({
      where: { id }
    });
  }

  async createFrequency(data: CreateOrChangeFrequencyData) {
    let createdFrequency = await this.prisma.frequency.create({
      data: {
        ...data,
        discountPercentage: data.discountPercentage ?? 0
      }
    });
    const createdFrequencyCouponInfo =
      await this.stripeCouponService.createDiscount(
        createdFrequency,
        this.req.tenantId
      );

    if (createdFrequencyCouponInfo) {
      createdFrequency =
        await this.stripeCouponService.updateFrequencyStripeCouponId(
          createdFrequency,
          createdFrequencyCouponInfo
        );
    }

    return createdFrequency;
  }

  async changeFrequencyData(
    id: Frequency['id'],
    data: CreateOrChangeFrequencyData
  ) {
    const existingFrequency = await this.prisma.frequency.findUnique({
      where: { id }
    });

    if (!existingFrequency) {
      throw new NotFoundException(`Frequency with ID ${id} not found`);
    }

    let updatedFrequency = await this.prisma.frequency.update({
      where: { id },
      data: {
        ...data,
        discountPercentage: data.discountPercentage ?? 0
      }
    });

    const updatedFrequencyCouponInfo =
      await this.stripeCouponService.updateFrequency(
        existingFrequency,
        updatedFrequency,
        this.req.tenantId
      );

    if (updatedFrequencyCouponInfo) {
      updatedFrequency =
        await this.stripeCouponService.updateFrequencyStripeCouponId(
          updatedFrequency,
          updatedFrequencyCouponInfo
        );
    }

    return updatedFrequency;
  }
}
