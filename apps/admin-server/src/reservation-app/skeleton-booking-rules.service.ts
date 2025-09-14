import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SkeletonBookingRulesService {
  constructor(private prisma: PrismaService) {}

  async getBookingRulesByTenantId(tenantId: string) {
    const companyData = await this.prisma.company.findUnique({
      where: { subdomain: tenantId },
      include: { bookingRules: true }
    });

    return companyData?.bookingRules ?? null;
  }
}
