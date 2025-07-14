import axios, { type AxiosRequestConfig } from 'axios';
import { headers as nextHeaders } from 'next/headers';

import { extractSubdomain } from '@/utils/api';

import { RequestHandler } from './RequestHandler';

const BACKEND_BASE_URL = process.env.SSR_SKELETON_BACKEND_BASE_URL;

export const ssrClient = axios.create({
  baseURL: BACKEND_BASE_URL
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
  const headersWithSsr = {
    ...headers,
    'x-tenant-id':
      extractSubdomain((await nextHeaders()).get('host') ?? '') ?? '',
    cookie: (await nextHeaders()).get('cookie') ?? ''
  };
  return new RequestHandler(headersWithSsr, axiosOptions, ssrClient);
}
