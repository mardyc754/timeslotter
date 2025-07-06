import { Injectable } from '@nestjs/common';
import { BookingRules, Company, Manager } from '@prisma/admin-client';

import { PrismaService } from '@/common/prisma.service';

import { CreateCompanyData } from '@/schemas/company';

import { includeFullCompanyDetails } from '@/queries/serviceQuery';

import { parseCompanyData } from '@/utils/companyUtils';

import { defaultBookingRules } from './constants';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    const companyData = parseCompanyData(
      await this.prisma.company.findUnique({
        where: { id },
        ...includeFullCompanyDetails
      })
    );

    if (!companyData) {
      return {
        id: 0,
        name: '',
        phone: '',
        email: '',
        homepageMainTitle: '',
        homepageSubTitle: '',
        bookingRules: null,
        emailServerConfig: null,
        smsGatewayConfig: null,
        stripeGatewayConfig: null
      };
    }

    return companyData;
  }

  public async getCompanyByUserId(userId: Manager['id']) {
    return parseCompanyData(
      await this.prisma.company.findFirst({
        where: { managers: { some: { id: userId } } },
        ...includeFullCompanyDetails
      })
    );
  }

  public async createCompany(
    data: CreateCompanyData,
    managerId: Manager['id']
  ) {
    // TODO: create the logic for creating a company with custom database URL
    return parseCompanyData(
      await this.prisma.company.create({
        data: {
          ...data,
          databaseUrl: process.env.SKELETON_DATABASE_URL || '',
          bookingRules: {
            create: defaultBookingRules
          },
          managers: {
            connect: { id: managerId }
          }
        },
        ...includeFullCompanyDetails
      })
    );
  }

  public async changeCompanyData(data: Partial<Omit<Company, 'subdomain'>>) {
    return parseCompanyData(
      await this.prisma.company.update({
        where: { id: data.id },
        data,
        ...includeFullCompanyDetails
      })
    );
  }

  public async changeBookingRules(data: Omit<BookingRules, 'id' | 'changed'>) {
    const { companyId, ...creationData } = data;
    return parseCompanyData(
      await this.prisma.company.update({
        where: { id: data.companyId },
        data: {
          bookingRules: {
            upsert: {
              where: { companyId: companyId },
              create: creationData,
              update: { ...creationData, changed: true }
            }
          }
        },
        ...includeFullCompanyDetails
      })
    );
  }
}
