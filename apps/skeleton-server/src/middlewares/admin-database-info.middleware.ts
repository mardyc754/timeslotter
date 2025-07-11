import { CompanyService } from '@/company/company.service';
import { AdminJwtPayload } from '@/user/auth/types';
import {
  BadRequestException,
  Injectable,
  Logger,
  NestMiddleware,
  UnauthorizedException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NextFunction } from 'express';

import { DatabaseInfoWithSubdomain } from '@/common/types';

/**
 * Middleware to handle the extraction of database information
 * based on the subdomain provided in the JWT token.
 */
@Injectable()
export class AdminDatabaseMiddleware implements NestMiddleware {
  private readonly logger = new Logger(AdminDatabaseMiddleware.name);

  constructor(
    private readonly companyService: CompanyService,
    private readonly jwtService: JwtService
  ) {}

  async use(
    request: Request & {
      body?: {
        subdomain: string;
      };
      database?: DatabaseInfoWithSubdomain;
      headers: Record<string, string>;
    },
    res: Response,
    next: NextFunction
  ) {
    const headers = request.headers;

    const authHeader = headers['authorization'];
    if (!authHeader) {
      this.logger.error(
        'AdminDatabaseInterceptor: Authorization header is missing'
      );
      throw new UnauthorizedException(
        'AdminDatabaseInterceptor: Authorization header is missing'
      );
    }

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      this.logger.error(
        'AdminDatabaseInterceptor: Token is missing in the Authorization header'
      );
      throw new UnauthorizedException(
        'AdminDatabaseInterceptor: Token is missing in the Authorization header'
      );
    }

    const subdomain = this.jwtService.decode<AdminJwtPayload>(token)?.subdomain;
    if (!subdomain) {
      this.logger.error(
        'AdminDatabaseInterceptor: Subdomain not found in token'
      );
      throw new BadRequestException(
        'AdminDatabaseInterceptor: Subdomain not found in token'
      );
    }

    const databaseUrl = await this.companyService.getDatabaseUrl(subdomain);

    request.database = {
      ...databaseUrl,
      subdomain
    };
    return next();
  }
}
