import { NextResponse } from 'next/server';

import { logout } from '@/api/auth';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';

import type { LoginSuccessData } from '@timeslotter/validation-schemas/api/auth';

export async function POST() {
  try {
    const requestHandler = await ssrRequestHandler(undefined, {
      maxRedirects: 0 // not to lose cookies on redirect
    });

    const backendRes = await requestHandler.handleWithFullDetails(logout());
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
    console.error('Logout proxy error:', (error as Error).message);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
