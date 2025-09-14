import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';

import { RESERVATION_APP_BACKEND_BASE_URL } from '@/common/constants';

import { createAuthorizationHeaderFromCookie } from './utils';

@Injectable()
export class ReservationAppApiService {
  private readonly logger = new Logger(ReservationAppApiService.name);
  constructor(private readonly httpService: HttpService) {}

  public async get<T>(
    url: string,
    params?: Record<string, unknown>,
    headers?: Record<string, string>
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get<T>(`${RESERVATION_APP_BACKEND_BASE_URL}/${url}`, {
          params,
          headers: {
            authorization: createAuthorizationHeaderFromCookie(headers),
            'x-tenant-id': headers?.['x-tenant-id']
            // ...headers,
            // cookie: extractCookies(headers)
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error fetching data from ${url}: ${error.message}`
            );
            throw new BadRequestException(
              `Failed to fetch data from ${url}: ${error.message}. Reason: ${error.response?.data?.message}`
            );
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
        .post<T>(`${RESERVATION_APP_BACKEND_BASE_URL}/${url}`, body, {
          headers: {
            // ...headers,
            // cookie: extractCookies(headers)
            authorization: createAuthorizationHeaderFromCookie(headers),
            'x-tenant-id': headers?.['x-tenant-id']
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error posting data to ${url}: ${error.message}. Reason: ${error.response?.data?.message}`
            );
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
        .put<T>(`${RESERVATION_APP_BACKEND_BASE_URL}/${url}`, body, {
          headers: {
            // ...headers, // for some reason including all headers will break the put request
            // cookie: extractCookies(headers)
            authorization: createAuthorizationHeaderFromCookie(headers),
            'x-tenant-id': headers?.['x-tenant-id']
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error putting data to ${url}: ${error.message}. Reason: ${error.response?.data?.message}`
            );
            throw new BadRequestException(`Failed to put data to ${url}`);
          })
        )
    );

    return { data };
  }

  public async delete(url: string, headers?: Record<string, string>) {
    const { data } = await firstValueFrom(
      this.httpService
        .delete(`${RESERVATION_APP_BACKEND_BASE_URL}/${url}`, {
          headers: {
            // ...headers,
            // cookie: extractCookies(headers)
            authorization: createAuthorizationHeaderFromCookie(headers),
            'x-tenant-id': headers?.['x-tenant-id']
          }
        })
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error deleting data from ${url}: ${error.message}`
            );
            throw new BadRequestException(
              `Failed to delete data from ${url}: ${error.message}. Reason: ${error.response?.data?.message}`
            );
          })
        )
    );

    return { data };
  }
}
