import { AdminApiService } from '@/external-api/admin-api/admin-api.service';
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import {
  Company,
  CompanyWithManagers,
  FullCompany,
  ThemePalette
} from '@timeslotter/validation-schemas/api/company';

import { CacheService } from '@/common/cache/cache.service';
import { DatabaseInfo } from '@/common/types';

import { getEssentialCompanyData, parseCompanyData } from './utils';

@Injectable()
export class CompanyService {
  private readonly logger = new Logger(CompanyService.name);

  constructor(
    private readonly adminApiService: AdminApiService,
    private readonly cacheService: CacheService
  ) {}

  async getFullCompanyDataById(
    id: Company['id'],
    headers?: Record<string, string>
  ) {
    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/${id}`,
      undefined,
      headers
    );

    return parseCompanyData(company);
  }

  async getCompanyById(id: Company['id'], headers?: Record<string, string>) {
    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/${id}`,
      undefined,
      headers
    );

    return getEssentialCompanyData(company);
  }

  async getCompanyByIdWithManagers(
    id: Company['id'],
    headers?: Record<string, string>
  ) {
    const { data: company } =
      await this.adminApiService.get<CompanyWithManagers>(
        `companies/${id}`,
        { includeManagers: 'true' },
        // undefined,
        headers
      );

    return { ...getEssentialCompanyData(company), managers: company.managers };
  }

  async getCompanyByManagerId(
    id: number, // Manager's ID
    headers?: Record<string, string>
  ) {
    const { data: company } =
      await this.adminApiService.get<CompanyWithManagers>(
        `companies/user/${id}`,
        { includeManagers: 'true' },
        headers
      );

    return { ...getEssentialCompanyData(company), managers: company.managers };
  }

  async getCompanyFromHeaders(headers: Record<string, string>) {
    const tenantId = headers['x-tenant-id'];
    if (!tenantId) {
      throw new BadRequestException(
        'getCompanyFromHeaders: Tenant id not found in headers'
      );
    }

    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${tenantId}`,
      undefined,
      headers
    );

    return getEssentialCompanyData(company);
  }

  async getFullCompanyDataFromHeaders(headers: Record<string, string>) {
    const tenantId = headers['x-tenant-id'];
    if (!tenantId) {
      throw new BadRequestException(
        'getFullCompanyDataFromHeaders: Tenant id not found in headers'
      );
    }

    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${tenantId}`,
      undefined,
      headers
    );

    return parseCompanyData(company);
  }

  async getCompanyFromTenantId(tenantId: string) {
    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${tenantId}`,
      undefined,
      {
        'x-tenant-id': tenantId
      }
    );

    return getEssentialCompanyData(company);
  }

  async getThemeFromHeaders(headers: Record<string, string>) {
    const tenantId = headers['x-tenant-id'];
    if (!tenantId) {
      throw new BadRequestException(
        'getThemeFromHeaders: Tenant id not found in headers'
      );
    }
    const { data: themePalette } = await this.adminApiService.get<ThemePalette>(
      `companies/subdomain/${tenantId}/theme`,
      undefined,
      {
        'x-tenant-id': tenantId
      }
    );

    return themePalette;
  }

  async getFullCompanyDataFromTenantId(tenantId: string): Promise<FullCompany> {
    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${tenantId}`,
      undefined,
      {
        'x-tenant-id': tenantId
      }
    );

    return parseCompanyData(company);
  }

  async getDatabaseUrl(tenantId: string) {
    const cacheKey = `database-url:${tenantId}`;

    return this.cacheService.getOrSetDynamically<DatabaseInfo>(
      cacheKey,
      async () => {
        this.logger.verbose(`Caching database URL for tenant ID: ${tenantId}`);

        const { data } = await this.adminApiService.get<DatabaseInfo>(
          `companies/database-url/${tenantId}`,
          undefined,
          {
            'x-tenant-id': tenantId
          }
        );

        return data;
      },
      60 * 1000 * 1000
    );
  }

  async getDatabaseUrlById(id: number, tenantId: string) {
    const cacheKey = `database-url:${tenantId}`;

    return await this.cacheService.getOrSetDynamically<DatabaseInfo>(
      cacheKey,
      async () => {
        this.logger.verbose(
          `Fetching database URL for ID: ${id} and tenant ID: ${tenantId}`
        );
        const { data } = await this.adminApiService.get<DatabaseInfo>(
          `companies/database-url/id/${id}`,
          undefined,
          {
            'x-tenant-id': tenantId
          }
        );

        return data;
      },
      60 * 1000 * 1000
    );
  }
}
