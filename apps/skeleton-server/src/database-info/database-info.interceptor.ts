import { CompanyService } from '@/company/company.service';
import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor
} from '@nestjs/common';
import { Observable, from } from 'rxjs';
import { switchMap } from 'rxjs/operators';

import { DatabaseInfo, DatabaseInfoWithSubdomain } from '@/common/types';

/**
 * Interceptor to handle the extraction of database information
 * based on the subdomain provided in the request headers.
 * This interceptor should be used for the client-side API
 */
@Injectable()
export class DatabaseInfoInterceptor implements NestInterceptor {
  private readonly logger = new Logger(DatabaseInfoInterceptor.name);
  constructor(private readonly companyService: CompanyService) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler
  ): Observable<DatabaseInfoWithSubdomain> {
    const request = context.switchToHttp().getRequest();
    const tenantId = request.headers['x-tenant-id'];

    if (!tenantId) {
      this.logger.error(
        'DatabaseInfoInterceptor: Subdomain not found in headers'
      );
      throw new BadRequestException(
        'DatabaseInfoInterceptor: Subdomain not found in headers'
      );
    }

    return from(this.companyService.getDatabaseUrl(tenantId)).pipe(
      switchMap((database: DatabaseInfo) => {
        request.database = {
          ...database,
          subdomain: tenantId
        };
        return next.handle();
      })
    );
  }
}
