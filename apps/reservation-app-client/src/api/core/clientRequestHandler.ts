import axios, { type AxiosRequestConfig } from 'axios';

import { RequestHandler } from './RequestHandler';

const rootDomain =
  process.env.NEXT_PUBLIC_RESERVATION_APP_FRONTEND_BASE_URL ?? 'localhost:3000';

/**
 * this is an axios client that proxies requests through the Next.js `middleware.ts`
 * to the backend API.
 */
const csrClient = axios.create({
  withCredentials: true
});

/**
 * Creates an instance of the RequestHandler class
 * that is used for client side rendering (CSR) requests.
 * It sets the base URL to `/api` and uses the default axios client
 * to proxy requests through the Next.js `middleware.ts` that are sent to the backend from there.
 */
export function clientRequestHandler(
  headers: Record<string, string | null> = {},
  axiosOptions: AxiosRequestConfig = {}
) {
  let tenantId = headers['x-tenant-id'] ?? '';
  const hrefWithoutOrigin = window.location.href?.replace(rootDomain, '');

  if (
    !tenantId &&
    hrefWithoutOrigin?.startsWith('/s/') &&
    hrefWithoutOrigin.split('/').length > 2
  ) {
    tenantId = hrefWithoutOrigin.split('/')[2] ?? '';
  }

  const headersWithCsr = {
    ...headers,
    'x-tenant-id': tenantId
  };
  return new RequestHandler(
    headersWithCsr,
    { baseURL: `/s/${tenantId}/api`, ...axiosOptions },
    csrClient
  );
}
