import { Injectable } from '@nestjs/common';
import { Company, Manager } from '@prisma/admin-client';

import { PrismaService } from '@/common/prisma.service';

import { includeFullCompanyDetails } from '@/queries/serviceQuery';

@Injectable()
export class SkeletonCompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    return await this.prisma.company.findUnique({
      where: { id },
      ...includeFullCompanyDetails
    });
  }

  public async getCompanyByUserId(userId: Manager['id']) {
    return await this.prisma.company.findFirst({
      where: { managers: { some: { id: userId } } },
      ...includeFullCompanyDetails
    });
  }

  public async getCompanyBySubdomain(subdomain: Company['subdomain']) {
    return await this.prisma.company.findUnique({
      where: { subdomain },
      ...includeFullCompanyDetails
    });
  }
}
