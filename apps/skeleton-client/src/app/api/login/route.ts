import { headers } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';

import { fetcher } from '@/lib/axios';

import { LoginSuccessData } from '@/schemas/api/auth';
import type { LoginData } from '@/schemas/forms/auth';

import { extractSubdomain } from '@/utils/api';

// Proxied login route to handle cookies correctly for subdomains
// Next js does not support cookies from main domain to subdomain
// so we need to proxy the login request through the main domain
export async function POST(req: NextRequest) {
  const body = (await req.json()) as LoginData;

  try {
    const backendRes = await fetcher.post<LoginSuccessData>(
      '/auth/login',
      body,
      {
        withCredentials: true,
        maxRedirects: 0, // not to lose cookies on redirect
        headers: {
          'x-tenant-id':
            extractSubdomain((await headers()).get('host') ?? '') ?? ''
        }
      }
    );

    const setCookie = backendRes.headers['set-cookie'];

    const res = new NextResponse<LoginSuccessData>(
      JSON.stringify(backendRes.data),
      {
        status: backendRes.status,
        headers: {
          'Content-Type': 'application/json',
          'set-cookie': setCookie?.join('; ') ?? ''
        }
      }
    );

    return res;
  } catch (error: unknown) {
    console.error('Login proxy error:', (error as Error).message);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
