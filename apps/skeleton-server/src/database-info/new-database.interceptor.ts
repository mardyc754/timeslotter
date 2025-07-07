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
 * based on the subdomain provided in the request body.
 */
@Injectable()
export class NewDatabaseInterceptor implements NestInterceptor {
  private readonly logger = new Logger(NewDatabaseInterceptor.name);

  constructor(private readonly companyService: CompanyService) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler
  ): Observable<DatabaseInfoWithSubdomain> {
    const request = context.switchToHttp().getRequest<{
      body?: {
        subdomain: string;
      };
      database?: DatabaseInfoWithSubdomain;
    }>();
    if (!request.body) {
      throw new BadRequestException(
        'NewDatabaseInterceptor: Request body is missing'
      );
    }
    const subdomain = request.body.subdomain;

    if (!subdomain) {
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
