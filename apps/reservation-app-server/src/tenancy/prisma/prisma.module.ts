import { CompanyModule } from '@/tenancy/company/company.module';
import { BadRequestException, Logger, Module, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';

import { ReservationAppCacheModule } from '@/common/cache/cache.module';
import { AggregatedByTenantIdRequest } from '@/common/types';

import { PrismaService } from './prisma.service';

export const PRISMA_CLIENT = 'PRISMA_CLIENT';
export const ADMIN_PRISMA_CLIENT = 'ADMIN_PRISMA_CLIENT';

/**
 * This module provides Prisma Client connections for different tenants.
 * To be used with requests for the frontend application.
 *
 * Important: every injectable that uses this provider will become request-scoped
 * and this will bubble up to the other injectables that use this provider indirectly.
 */
const prismaClientProvider = {
  provide: PRISMA_CLIENT,
  scope: Scope.REQUEST,
  durable: true, // this is important to make sure that the context id is not lost
  useFactory: async (
    req: AggregatedByTenantIdRequest, // the payload from AggregateByTenantContextIdStrategy
    tenantService: PrismaService
  ) => {
    const tenantId = req.tenantId;
    const logger = new Logger('PrismaClientConnectionProvider');

    if (!tenantId) {
      logger.error(
        `x-tenant-id not found in request headers for request: ${req.url}`
      );
      throw new BadRequestException(
        `x-tenant-id not found in request headers for request: ${req.url}`
      );
    }

    return await tenantService.getPrismaClient(tenantId);
  },
  inject: [
    REQUEST, // use `request-scoped` for all usages
    PrismaService
  ]
};

@Module({
  imports: [CompanyModule, ReservationAppCacheModule],
  providers: [PrismaService, prismaClientProvider],
  exports: [PrismaService, PRISMA_CLIENT]
})
export class PrismaModule {}
