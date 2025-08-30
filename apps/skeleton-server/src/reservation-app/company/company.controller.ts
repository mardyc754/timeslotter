import { CompanyService } from '@/tenancy/company/company.service';
import { Controller, Get, Headers, Param, ParseIntPipe } from '@nestjs/common';
import { Company } from '@timeslotter/validation-schemas/api/company';

@Controller('reservation-app/companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get('current')
  async getCurrentCompany(@Headers() headers: Record<string, string>) {
    return await this.companyService.getCompanyFromHeaders(headers);
  }

  @Get('current/theme')
  async getCurrentCompanyTheme(@Headers() headers: Record<string, string>) {
    return await this.companyService.getThemeFromHeaders(headers);
  }

  @Get(':id')
  async getCompanyById(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.companyService.getCompanyById(id, headers);
  }
}
