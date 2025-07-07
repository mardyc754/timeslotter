import { extractSubdomainFromHeaders } from '@/admin-api/utils';
import { CompanyService } from '@/company/company.service';
import { DatabaseInfo, DatabaseInfoWithSubdomain } from '@/company/types';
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
    const subdomain = extractSubdomainFromHeaders(request.headers);

    if (!subdomain) {
      this.logger.error(
        'DatabaseInfoInterceptor: Subdomain not found in headers'
      );
      throw new BadRequestException(
        'DatabaseInfoInterceptor: Subdomain not found in headers'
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
