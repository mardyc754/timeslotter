import { CompanyService } from '@/company/company.service';
import { ADMIN_JWT } from '@/user/auth/admin-jwt/admin-jwt.module';
import { AdminJwtPayload } from '@/user/auth/types';
import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Inject,
  Injectable,
  Logger,
  NestInterceptor,
  UnauthorizedException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable, from } from 'rxjs';
import { switchMap } from 'rxjs/operators';

import { DatabaseInfo, DatabaseInfoWithSubdomain } from '@/common/types';

/**
 * Interceptor to handle the extraction of database information
 * based on the subdomain provided in the JWT token.
 */
@Injectable()
export class AdminDatabaseInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AdminDatabaseInterceptor.name);

  constructor(
    private readonly companyService: CompanyService,
    @Inject(ADMIN_JWT) private readonly jwtService: JwtService
  ) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler
  ): Observable<DatabaseInfoWithSubdomain> {
    const request = context.switchToHttp().getRequest<{
      body?: {
        subdomain: string;
      };
      database?: DatabaseInfoWithSubdomain;
      headers: Record<string, string>;
    }>();

    console.log(
      'AdminDatabaseInterceptor: Intercepting request to extract database information'
    );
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

    return from(this.companyService.getDatabaseUrl(subdomain)).pipe(
      switchMap((database: DatabaseInfo) => {
        request.database = {
          ...database,
          subdomain
        };
        return next.handle();
      })
    );
  }
}
