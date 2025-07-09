import { getCookie, setCookie } from 'cookies-next/server';
import { type NextRequest, NextResponse } from 'next/server';

import { extractSubdomain } from './utils/api';

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const subdomain = extractSubdomain(
    request.url,
    request.headers.get('host') ?? ''
  );

  // attach authToken to client side requests if available
  if (pathname.startsWith('/api')) {
    console.log('Middleware: API request detected', pathname);
    // if sending a request to /api/...
    const newResponse = NextResponse.next(); // prepare a new response

    // modify your response if needed
    // const authCookie = request.cookies.get('authToken');
    const authToken = await getCookie('authToken', {
      req: request
    });

    if (authToken) {
      await setCookie('authToken', authToken, {
        res: newResponse
      });
    }

    console.log('Middleware: x-tenant-id set to', subdomain);
    newResponse.headers.set('x-tenant-id', subdomain ?? ''); // set the subdomain as a header

    return newResponse; // return the modified response
  }

  // For the root path on a subdomain, rewrite to the subdomain page
  if (subdomain && pathname.startsWith('/')) {
    return NextResponse.rewrite(
      new URL(`/s/${subdomain}${pathname}${search}`, request.url)
    );
  }

  // On the root domain, allow normal access
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
    //  * 1. /api routes
     * 1. /_next (Next.js internals)
     * 2. all root files inside /public (e.g. /favicon.ico)
     */
    '/((?!_next|[\\w-]+\\.\\w+).*)'
  ]
};
