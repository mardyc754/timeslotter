import { Injectable } from '@nestjs/common';
import { BookingRules, Company, Manager } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

import { EmailServerConfigUpsert } from '@/schemas/company';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    return await this.prisma.company.findUnique({
      where: { id },
      include: { bookingRules: true, emailServerConfig: true }
    });
  }

  public async getCompanyByUserId(userId: Manager['id']) {
    return await this.prisma.company.findFirst({
      where: { managers: { some: { id: userId } } },
      include: { bookingRules: true }
    });
  }

  public async changeCompanyData(data: Company) {
    return await this.prisma.company.update({
      where: { id: data.id },
      data,
      include: { bookingRules: true }
    });
  }

  public async changeBookingRules(data: Omit<BookingRules, 'id'>) {
    const { companyId, ...creationData } = data;
    return await this.prisma.company.update({
      where: { id: data.companyId },
      data: {
        bookingRules: {
          upsert: {
            where: { companyId: companyId },
            create: creationData,
            update: creationData
          }
        }
      },
      include: { bookingRules: true }
    });
  }

  public async createOrUpdateEmailServerConfig(
    id: Company['id'],
    data: EmailServerConfigUpsert
  ) {
    return await this.prisma.emailServerConfig.upsert({
      where: { companyId: id },
      create: { companyId: id, ...data },
      update: { companyId: id, ...data }
    });
  }
}
