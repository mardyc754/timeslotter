import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';

import { ADMIN_BACKEND_BASE_URL } from '@/common/constants';

import { Company } from '@/schemas/company';

@Injectable()
export class CompanyService {
  constructor(private readonly httpService: HttpService) {}

  async getCompanyById(id: Company['id']) {
    const { data: company } = await firstValueFrom(
      this.httpService
        .get<Company>(`${ADMIN_BACKEND_BASE_URL}/companies/${id}`)
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching company with ID ${id}:`,
              error.message
            );
            throw new BadRequestException(
              `Could not fetch company with ID ${id}`
            );
          })
        )
    );

    return company;
  }

  async getCompanyByIdForClient(id: Company['id']) {
    const { data: company } = await firstValueFrom(
      this.httpService
        .get<Company>(`${ADMIN_BACKEND_BASE_URL}/companies/${id}`)
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching company with ID ${id}:`,
              error.message
            );
            throw new BadRequestException(
              `Could not fetch company with ID ${id}`
            );
          })
        )
    );

    return {
      id: company.id,
      name: company.name,
      phone: company.phone,
      email: company.email,
      bookingRules: company.bookingRules,
      homepageMainTitle: company.homepageMainTitle,
      homepageSubTitle: company.homepageSubTitle,
      hasPaymentGateway: !!company.stripeGatewayConfig
    };
  }
}
