import { AdminApiService } from '@/admin-api/admin-api.service';
import { extractSubdomainFromHeaders } from '@/admin-api/utils';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';

import { Company, FullCompany } from '@/schemas/company';

import { getEssentialCompanyData, parseCompanyData } from './utils';

@Injectable()
export class CompanyService {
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

    const cachedUrl = await this.cacheManager.get<string>(cacheKey);

    if (cachedUrl) {
      return cachedUrl;
    }

    const { data: databaseUrl } = await this.adminApiService.get<string>(
      `companies/database-url/${subdomain}`,
      undefined,
      {
        'x-subdomain': subdomain
      }
    );

    await this.cacheManager.set(cacheKey, databaseUrl, 60000); // Cache for 1 hour

    return databaseUrl;
  }
}
