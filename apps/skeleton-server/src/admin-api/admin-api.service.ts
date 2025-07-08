import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable, Logger, Scope } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';

import { ADMIN_BACKEND_BASE_URL } from '@/common/constants';

import { extractSubdomainFromHeaders } from './utils';

@Injectable()
export class AdminApiService {
  private readonly logger = new Logger(AdminApiService.name);
  constructor(private readonly httpService: HttpService) {}

  public async get<T>(
    url: string,
    params?: Record<string, string>,
    headers?: Record<string, string>
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get<T>(`${ADMIN_BACKEND_BASE_URL}/${url}`, {
          params,
          headers: {
            'x-subdomain': extractSubdomainFromHeaders(headers)
            // ...headers,
            // cookie: extractCookies(headers)
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error fetching data from ${url}: ${error.message}`
            );
            throw new BadRequestException(`Failed to fetch data from ${url}`);
          })
        )
    );

    return { data };
  }

  public async post<T, K>(
    url: string,
    body: K,
    headers?: Record<string, string>
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .post<T>(`${ADMIN_BACKEND_BASE_URL}/${url}`, body, {
          headers: {
            'x-subdomain': extractSubdomainFromHeaders(headers)

            // ...headers,
            // cookie: extractCookies(headers)
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(`Error posting data to ${url}: ${error.message}`);
            throw new BadRequestException(`Failed to post data to ${url}`);
          })
        )
    );

    return { data };
  }

  public async put<T, K>(
    url: string,
    body?: K,
    headers?: Record<string, string>
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .put<T>(`${ADMIN_BACKEND_BASE_URL}/${url}`, body, {
          headers: {
            'x-subdomain': extractSubdomainFromHeaders(headers)
            // ...headers, // for some reason including all headers will break the put request
            // cookie: extractCookies(headers)
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(`Error putting data to ${url}: ${error.message}`);
            throw new BadRequestException(`Failed to put data to ${url}`);
          })
        )
    );

    return { data };
  }

  public async delete(url: string, headers?: Record<string, string>) {
    const { data } = await firstValueFrom(
      this.httpService
        .delete(`${ADMIN_BACKEND_BASE_URL}/${url}`, {
          headers: {
            'x-subdomain': extractSubdomainFromHeaders(headers)
            // ...headers,
            // cookie: extractCookies(headers)
            // authorization: createAuthorizationHeaderFromCookie(headers)
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error deleting data from ${url}: ${error.message}`
            );
            throw new BadRequestException(`Failed to delete data from ${url}`);
          })
        )
    );

    return { data };
  }
}
