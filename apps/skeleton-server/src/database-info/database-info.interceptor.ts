import { extractSubdomainFromHeaders } from '@/admin-api/utils';
import { CompanyService } from '@/company/company.service';
import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from '@nestjs/common';
import { from } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable()
export class DatabaseInfoInterceptor implements NestInterceptor {
  constructor(private readonly companyService: CompanyService) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const request = context.switchToHttp().getRequest();
    const subdomain = extractSubdomainFromHeaders(request.headers);
    if (!subdomain) {
      throw new BadRequestException(
        'DatabaseInfoInterceptor: Subdomain not found in headers'
      );
    }

    return from(this.companyService.getDatabaseUrl(subdomain)).pipe(
      switchMap((databaseURL: string) => {
        request.databaseURL = databaseURL;
        return next.handle();
      })
    );
  }
}
