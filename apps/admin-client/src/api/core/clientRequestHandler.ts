import axios, { type AxiosRequestConfig } from 'axios';

import { RequestHandler } from './RequestHandler';

// const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL;

/**
 * this is an axios client that proxies requests through the Next.js `middleware.ts`
 * to the backend API.
 */
export const csrClient = axios.create({
  baseURL: '/api',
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
  return new RequestHandler(headers, axiosOptions, csrClient);
}
