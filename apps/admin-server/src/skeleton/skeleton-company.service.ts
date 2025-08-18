import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { Company, DatabaseConfig, Manager } from '@prisma/admin-client';

import { PrismaService } from '@/common/prisma.service';

import {
  companyInclude,
  includeFullCompanyDetails
} from '@/queries/serviceQuery';

@Injectable()
export class SkeletonCompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id'], includeManagers = false) {
    if (includeManagers) {
      return await this.prisma.company.findUnique({
        where: { id },
        omit: {
          databaseConfigId: true
        },
        include: {
          ...companyInclude,
          managers: {
            select: {
              id: true,
              email: true
            }
          }
        }
      });
    }

    return await this.prisma.company.findUnique({
      where: { id },
      ...includeFullCompanyDetails
    });
  }

  public async getCompanyByUserId(
    userId: Manager['id'],
    includeManagers = false
  ) {
    if (includeManagers) {
      return await this.prisma.company.findFirst({
        where: { managers: { some: { id: userId } } },
        omit: {
          databaseConfigId: true
        },
        include: {
          ...companyInclude,
          managers: {
            select: {
              id: true,
              email: true
            }
          }
        }
      });
    }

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

  public async getThemeBySubdomain(subdomain: Company['subdomain']) {
    const themePalette = await this.prisma.themePalette.findFirst({
      where: { companies: { some: { subdomain } } }
    });

    return themePalette?.data;
  }

  public async getDatabaseUrl(subdomain: Company['subdomain']) {
    const result = await this.prisma.company.findFirst({
      where: { subdomain },
      select: { id: true, databaseConfig: { select: { databaseUrl: true } } }
    });

    if (!result) {
      throw new NotFoundException(
        `Company with subdomain ${subdomain} not found`
      );
    }

    if (!result.databaseConfig?.databaseUrl) {
      throw new BadRequestException(
        `Database URL for company with subdomain ${subdomain} not found`
      );
    }

    return {
      id: result.id,
      databaseUrl: result.databaseConfig.databaseUrl
    };
  }

  public async getDatabaseUrlById(id: DatabaseConfig['id']) {
    const result = await this.prisma.databaseConfig.findUnique({
      where: { id },
      select: { id: true, databaseUrl: true }
    });

    if (!result) {
      throw new NotFoundException(`DatabaseConfig with id ${id} not found`);
    }

    return result;
  }
}
