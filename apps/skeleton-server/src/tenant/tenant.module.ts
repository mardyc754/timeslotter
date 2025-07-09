import { CompanyModule } from '@/company/company.module';
import { BadRequestException, Logger, Module, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';

import { RequestWithDatabase } from '@/common/types';

import { TenantService } from './tenant.service';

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
  // durable: true, // this is important to make sure that the context id is not lost
  useFactory: async (
    req: RequestWithDatabase,
    tenantService: TenantService
  ) => {
    const tenantId = req.headers['x-tenant-id'];
    const logger = new Logger('PrismaClientConnectionProvider');

    if (!tenantId) {
      logger.error(
        `Prisma client connection provider: x-tenant-id not found in request headers`
      );
      throw new BadRequestException(
        'Prisma client connection provider: x-tenant-id not found in request headers'
      );
    }

    return await tenantService.getPrismaClient(tenantId);
  },
  inject: [
    REQUEST, // use `request-scoped` for all usages
    TenantService
  ]
};

@Module({
  imports: [CompanyModule],
  providers: [TenantService, prismaClientProvider],
  exports: [TenantService, PRISMA_CLIENT]
})
export class TenantModule {}
