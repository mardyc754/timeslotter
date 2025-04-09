import { Injectable } from '@nestjs/common';
import { BookingRules, Company, Manager } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    return await this.prisma.company.findUnique({
      where: { id },
      include: {
        bookingRules: true,
        emailServerConfig: true,
        emailNotifications: true,
        smsGatewayConfig: true,
        smsNotifications: true
      }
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
}
