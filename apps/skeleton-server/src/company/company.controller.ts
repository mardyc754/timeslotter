import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

import { Company } from '@/schemas/company';

import { CompanyService } from './company.service';

@Controller('companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get(':id')
  async getCompanyById(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.companyService.getCompanyByIdForClient(id);
  }
}
