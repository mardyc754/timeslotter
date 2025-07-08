import { extractSubdomainFromHeaders } from '@/admin-api/utils';
import { CompanyModule } from '@/company/company.module';
import {
  ADMIN_JWT,
  AdminJwtModule
} from '@/user/auth/admin-jwt/admin-jwt.module';
import { AdminJwtPayload } from '@/user/auth/types';
import {
  BadRequestException,
  Logger,
  Module,
  Scope,
  UnauthorizedException
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';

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
const connectionProvider = {
  provide: PRISMA_CLIENT,
  scope: Scope.REQUEST,
  useFactory: async (
    req: RequestWithDatabase,
    tenantService: TenantService
  ) => {
    // TODO: instead of subdomain we may use x-tenant-id header
    // to get the tenant id from the request headers

    const subdomain = extractSubdomainFromHeaders(req.headers);
    const logger = new Logger('TenantModule prisma client provider');

    if (!subdomain) {
      logger.error(
        `Prisma client connection provider: Subdomain not found in request headers`
      );
      throw new BadRequestException(
        'Prisma client connection provider: Subdomain not found in request headers'
      );
    }

    return await tenantService.getPrismaClient(subdomain);
  },
  inject: [
    REQUEST, // use `request-scoped` for all usages
    TenantService
  ]
};

/**
 * This module provides Prisma Client connections for different tenants.
 * To be used with requests for the admin backend application.
 * TODO: maybe use x-tenant-id header instead of subdomain and merge with the connectionProvider?
 *
 * Important: every injectable that uses this provider will become request-scoped
 * and this will bubble up to the other injectables that use this provider indirectly.
 */
const adminConnectionProvider = {
  provide: ADMIN_PRISMA_CLIENT,
  scope: Scope.REQUEST,
  useFactory: async (
    req: RequestWithDatabase,
    jwtService: JwtService,
    tenantService: TenantService
  ) => {
    const logger = new Logger('TenantModule admin prisma client provider');

    const headers = req.headers;

    const authHeader = headers['authorization'];
    if (!authHeader) {
      logger.error('AdminDatabaseInterceptor: Authorization header is missing');
      throw new UnauthorizedException(
        'AdminDatabaseInterceptor: Authorization header is missing'
      );
    }

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      logger.error(
        'AdminDatabaseInterceptor: Token is missing in the Authorization header'
      );
      throw new UnauthorizedException(
        'AdminDatabaseInterceptor: Token is missing in the Authorization header'
      );
    }

    const subdomain = jwtService.decode<AdminJwtPayload>(token)?.subdomain;

    if (!subdomain) {
      logger.error('AdminDatabaseInterceptor: Subdomain not found in token');
      throw new BadRequestException(
        'AdminDatabaseInterceptor: Subdomain not found in token'
      );
    }

    return await tenantService.getPrismaClient(subdomain);
  },
  inject: [
    REQUEST, // use `request-scoped` for all usages
    ADMIN_JWT,
    TenantService
  ]
};

@Module({
  imports: [CompanyModule, AdminJwtModule],
  providers: [TenantService, connectionProvider, adminConnectionProvider],
  exports: [TenantService, PRISMA_CLIENT, ADMIN_PRISMA_CLIENT]
})
export class TenantModule {}
