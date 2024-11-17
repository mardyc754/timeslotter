import { Injectable } from '@nestjs/common';
import { Company, Manager } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    return await this.prisma.company.findUnique({
      where: { id }
    });
  }

  public async getCompanyByUserId(userId: Manager['id']) {
    return await this.prisma.company.findFirst({
      where: { managers: { some: { id: userId } } }
    });
  }

  public async changeCompanyData(data: Company) {
    return await this.prisma.company.update({
      where: { id: data.id },
      data
    });
  }
}
