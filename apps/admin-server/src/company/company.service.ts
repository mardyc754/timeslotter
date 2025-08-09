import { DatabaseService } from '@/database/database.service';
import { BadRequestException, Injectable } from '@nestjs/common';
import { BookingRules, Company, Manager } from '@prisma/admin-client';
import { CreateCompanyData } from '@timeslotter/validation-schemas/forms/company';

import { PrismaService } from '@/common/prisma.service';
import { CompanyWithAddress } from '@/common/prismaTypes';

import { includeFullCompanyDetails } from '@/queries/serviceQuery';

import { parseCompanyData } from '@/utils/companyUtils';

import { defaultBookingRules } from './constants';

@Injectable()
export class CompanyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly databaseService: DatabaseService
  ) {}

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
        stripeGatewayConfig: null,
        companyAddress: null
      };
    }

    return companyData;
  }

  public async getCompanyByTenantId(id: Company['subdomain']) {
    const companyData = parseCompanyData(
      await this.prisma.company.findUnique({
        where: { subdomain: id },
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
        stripeGatewayConfig: null,
        companyAddress: null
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
    managerId: Manager['id'],
    headers?: Record<string, string>
  ) {
    const createdCompany = parseCompanyData(
      await this.prisma.company.create({
        data: {
          ...data,
          companyAddress: {
            create: data.companyAddress
          },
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

    if (!createdCompany) {
      throw new BadRequestException('Failed to create company');
    }

    await this.databaseService.createSkeletonDatabase(
      data.subdomain,
      createdCompany.id,
      {
        ...headers,
        'x-tenant-id': data.subdomain
      }
    );

    return createdCompany;
  }

  public async changeCompanyData(data: Partial<CompanyWithAddress>) {
    return parseCompanyData(
      await this.prisma.company.update({
        where: { id: data.id },
        data: {
          ...data,
          companyAddress: data.companyAddress
            ? {
                upsert: {
                  where: { companyId: data.id },
                  create: data.companyAddress,
                  update: data.companyAddress
                }
              }
            : undefined
        },
        ...includeFullCompanyDetails
      })
    );
  }

  public async changeBookingRules(
    companyId: Company['id'],
    data: Omit<BookingRules, 'id' | 'changed' | 'companyId'>
  ) {
    return parseCompanyData(
      await this.prisma.company.update({
        where: { id: companyId },
        data: {
          bookingRules: {
            upsert: {
              where: { companyId: companyId },
              create: data,
              update: { ...data, changed: true }
            }
          }
        },
        ...includeFullCompanyDetails
      })
    );
  }
}
