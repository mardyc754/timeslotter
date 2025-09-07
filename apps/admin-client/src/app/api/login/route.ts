import { type LoginSuccessData } from '@timeslotter/validation-schemas/api/auth';
import type { LoginData } from '@timeslotter/validation-schemas/forms/auth';
import { AxiosError } from 'axios';
import { type NextRequest, NextResponse } from 'next/server';

import { login } from '@/api/auth';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';

// Proxied login route to handle cookies correctly for subdomains
// Next js does not support cookies from main domain to subdomain
// so we need to proxy the login request through the main domain
export async function POST(req: NextRequest) {
  const body = (await req.json()) as LoginData;

  try {
    const requestHandler = await ssrRequestHandler(undefined, {
      maxRedirects: 0 // not to lose cookies on redirect
    });

    const backendRes = await requestHandler.handleWithFullDetails(login(body));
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
    // eslint-disable-next-line no-console
    console.error('Login error:', (error as Error).message);
    if (error instanceof AxiosError) {
      return new NextResponse(
        `Error: ${(error.response?.data as { message: string })?.message ?? error.message}`,
        {
          status: error.response?.status ?? 500,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }

    return new NextResponse(
      `Internal Server Error: ${(error as Error).message}`,
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}
