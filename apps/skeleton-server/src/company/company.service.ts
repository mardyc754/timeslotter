import { AdminApiService } from '@/admin-api/admin-api.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  BadRequestException,
  Inject,
  Injectable,
  Logger
} from '@nestjs/common';
import {
  Company,
  CompanyWithManagers,
  FullCompany
} from '@timeslotter/validation-schemas/api/company';
import type { Cache } from 'cache-manager';

import { DatabaseInfo } from '@/common/types';

import { getEssentialCompanyData, parseCompanyData } from './utils';

@Injectable()
export class CompanyService {
  private readonly logger = new Logger(CompanyService.name);

  constructor(
    private readonly adminApiService: AdminApiService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache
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

  async getFullCompanyDataFromHeaders(
    headers: Record<string, string>
  ): Promise<FullCompany> {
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

    const cachedUrl = await this.cacheManager.get<DatabaseInfo>(cacheKey);

    if (cachedUrl) {
      return {
        ...cachedUrl
      };
    }

    const { data } = await this.adminApiService.get<DatabaseInfo>(
      `companies/database-url/${tenantId}`,
      undefined,
      {
        'x-tenant-id': tenantId
      }
    );

    this.logger.verbose(`Caching database URL for tenant ID: ${tenantId}`);
    await this.cacheManager.set(cacheKey, data, 60 * 1000 * 1000); // Cache for 1 hour

    return data;
  }

  async getDatabaseUrlById(id: number, tenantId: string) {
    const cacheKey = `database-url:${tenantId}`;

    const cachedUrl = await this.cacheManager.get<DatabaseInfo>(cacheKey);

    if (cachedUrl) {
      return {
        ...cachedUrl
      };
    }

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

    this.logger.verbose(`Caching database URL for tenant ID: ${tenantId}`);

    await this.cacheManager.set(cacheKey, data, 60 * 1000 * 1000); // Cache for 1 hour

    return data;
  }
}
