import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { Company } from '@prisma/client';

import { CompanyService } from './company.service';

@Controller('companies')
export class CompanyController {
  constructor(private companyService: CompanyService) {}

  @Get(':id')
  async getCompanyById(@Param('id', ParseIntPipe) id: Company['id']) {
    const company = await this.companyService.getCompanyById(id);
    return company;
  }
}
