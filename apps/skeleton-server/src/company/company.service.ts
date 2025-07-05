import { AdminApiService } from '@/admin-api/admin-api.service';
import { extractSubdomainFromHeaders } from '@/admin-api/utils';
import { BadRequestException, Injectable } from '@nestjs/common';

import { Company, FullCompany } from '@/schemas/company';

import { parseCompanyData } from './utils';

@Injectable()
export class CompanyService {
  constructor(private readonly adminApiService: AdminApiService) {}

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

    return {
      id: company.id,
      name: company.name,
      phone: company.phone,
      subdomain: company.subdomain,
      email: company.email,
      bookingRules: company.bookingRules,
      homepageMainTitle: company.homepageMainTitle,
      homepageSubTitle: company.homepageSubTitle,
      hasPaymentGateway: !!company.stripeGatewayConfig
    };
  }

  async getCompanyFromSubdomain(headers: Record<string, string>) {
    const subdomain = extractSubdomainFromHeaders(headers);
    if (!subdomain) {
      throw new BadRequestException('Subdomain not found in headers');
    }

    const { data: company } = await this.adminApiService.get<FullCompany>(
      `companies/subdomain/${subdomain}`,
      undefined,
      headers
    );

    return {
      id: company.id,
      name: company.name,
      phone: company.phone,
      subdomain: company.subdomain,
      email: company.email,
      bookingRules: company.bookingRules,
      homepageMainTitle: company.homepageMainTitle,
      homepageSubTitle: company.homepageSubTitle,
      hasPaymentGateway: !!company.stripeGatewayConfig
    };
  }
}
