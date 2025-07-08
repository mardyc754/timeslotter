import { AdminApiService } from '@/admin-api/admin-api.service';
import { extractSubdomainFromHeaders } from '@/admin-api/utils';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  BadRequestException,
  Inject,
  Injectable,
  Logger
} from '@nestjs/common';
import { Cache } from 'cache-manager';

import type { DatabaseInfo } from '@/common/types';

import { Company, FullCompany } from '@/schemas/company';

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

  async getCompanyFromHeaders(headers: Record<string, string>) {
    const subdomain = extractSubdomainFromHeaders(headers);
    if (!subdomain) {
      throw new BadRequestException(
        'getCompanyFromHeaders: Subdomain not found in headers'
      );
    }

    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${subdomain}`,
      undefined,
      headers
    );

    return getEssentialCompanyData(company);
  }

  async getFullCompanyDataFromHeaders(
    headers: Record<string, string>
  ): Promise<FullCompany> {
    const subdomain = extractSubdomainFromHeaders(headers);
    if (!subdomain) {
      throw new BadRequestException(
        'getFullCompanyDataFromHeaders: Subdomain not found in headers'
      );
    }

    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${subdomain}`,
      undefined,
      headers
    );

    return parseCompanyData(company);
  }

  async getCompanyFromSubdomain(subdomain: string) {
    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${subdomain}`,
      undefined,
      {
        'x-subdomain': subdomain
      }
    );

    return getEssentialCompanyData(company);
  }

  async getFullCompanyDataFromSubdomain(
    subdomain: string
  ): Promise<FullCompany> {
    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${subdomain}`,
      undefined,
      {
        'x-subdomain': subdomain
      }
    );

    return parseCompanyData(company);
  }

  async getDatabaseUrl(subdomain: string) {
    const cacheKey = `database-url:${subdomain}`;

    const cachedUrl = await this.cacheManager.get<DatabaseInfo>(cacheKey);

    if (cachedUrl) {
      return {
        ...cachedUrl
      };
    }

    const { data } = await this.adminApiService.get<DatabaseInfo>(
      `companies/database-url/${subdomain}`,
      undefined,
      {
        'x-subdomain': subdomain
      }
    );

    this.logger.verbose(`Caching database URL for subdomain: ${subdomain}`);
    await this.cacheManager.set(cacheKey, data, 60 * 1000 * 1000); // Cache for 1 hour

    return data;
  }

  async getDatabaseUrlById(id: number, subdomain: string) {
    const cacheKey = `database-url:${subdomain}`;

    const cachedUrl = await this.cacheManager.get<DatabaseInfo>(cacheKey);

    if (cachedUrl) {
      return {
        ...cachedUrl
      };
    }

    this.logger.verbose(
      `Fetching database URL for ID: ${id} and subdomain: ${subdomain}`
    );

    const { data } = await this.adminApiService.get<DatabaseInfo>(
      `companies/database-url/id/${id}`,
      undefined,
      {
        'x-subdomain': subdomain
      }
    );

    this.logger.verbose(`Caching database URL for subdomain: ${subdomain}`);

    await this.cacheManager.set(cacheKey, data, 60 * 1000 * 1000); // Cache for 1 hour

    return data;
  }
}
