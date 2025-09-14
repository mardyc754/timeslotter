import axios, { type AxiosRequestConfig } from 'axios';
import { cookies } from 'next/headers';

import { RequestHandler } from './RequestHandler';

const BACKEND_BASE_URL = process.env.SSR_ADMIN_BACKEND_BASE_URL;

const ssrClient = axios.create({
  baseURL: `${BACKEND_BASE_URL}/admin`
});

/**
 * Creates an instance of the RequestHandler class
 * that is used for server-side rendering (SSR) requests.
 * It uses the axios with the backend base URL, since the SSR requests
 * unlike client-side requests, do not go through the Next.js middleware.
 * For each request, it sets the `x-tenant-id` header based on the subdomain
 * extracted from the request headers.
 */
export async function ssrRequestHandler(
  headers: Record<string, string | number | null> = {},
  axiosOptions: AxiosRequestConfig = {}
) {
  const cookieStore = await cookies();
  const headersWithSsr = {
    ...headers,
    Cookie: cookieStore.toString()
  };
  return new RequestHandler(headersWithSsr, axiosOptions, ssrClient);
}
