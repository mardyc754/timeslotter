import { Injectable, NotFoundException } from '@nestjs/common';
import { Company } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    const data = await this.prisma.company.findUnique({
      where: { id },
      include: { bookingRules: true, stripeGatewayConfig: true }
    });

    if (!data) {
      throw new NotFoundException(`Company with id ${id} not found`);
    }

    const { stripeGatewayConfig, ...rest } = data;

    return {
      ...rest,
      hasPaymentGateway: !!stripeGatewayConfig
    };
  }
}
