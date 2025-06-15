import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';

import { Company } from '@/schemas/company';

@Injectable()
export class CompanyService {
  constructor(private readonly httpService: HttpService) {}

  async getCompanyById(id: Company['id']) {
    const { data: company } = await firstValueFrom(
      this.httpService
        .get<Company>(`${process.env.ADMIN_BACKEND_BASE_URL}/companies/${id}`)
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
}
