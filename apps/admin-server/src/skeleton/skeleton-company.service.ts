import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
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

  public async getDatabaseUrl(subdomain: Company['subdomain']) {
    const result = await this.prisma.company.findFirst({
      where: { subdomain },
      select: { databaseUrl: true }
    });

    if (!result) {
      throw new NotFoundException(
        `Company with subdomain ${subdomain} not found`
      );
    }

    if (!result.databaseUrl) {
      throw new BadRequestException(
        `Database URL for company with subdomain ${subdomain} not found`
      );
    }

    return result.databaseUrl;
  }
}
