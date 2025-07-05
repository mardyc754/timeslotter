import { Controller, Get, Headers, Param, ParseIntPipe } from '@nestjs/common';

import { Company } from '@/schemas/company';

import { CompanyService } from './company.service';

@Controller('companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get('current')
  async getCurrentCompany(@Headers() headers: Record<string, string>) {
    return await this.companyService.getCompanyFromSubdomain(headers);
  }

  @Get(':id')
  async getCompanyById(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.companyService.getCompanyById(id, headers);
  }
}
