import { getCookie, setCookie } from 'cookies-next/server';
import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname, href, origin } = request.nextUrl;
  const newResponse = NextResponse.next(); // prepare a new response

  let tenantId = '';

  const hrefWithoutOrigin = href?.replace(origin, '');

  if (
    hrefWithoutOrigin?.startsWith('/s/') &&
    hrefWithoutOrigin.split('/').length > 2
  ) {
    tenantId = hrefWithoutOrigin.split('/')[2] ?? '';

    newResponse.headers.set('x-tenant-id', tenantId);
  }

  // attach tenantId and authToken to client side requests if available
  if (pathname.startsWith(`/s/${tenantId}/api`)) {
    console.log('Middleware: API request detected', pathname);
    // if sending a request to /api/...

    const authToken = await getCookie('authToken', {
      req: request
    });

    if (authToken) {
      await setCookie('authToken', authToken, {
        res: newResponse,
        path: `/s/${tenantId}`
      });
    }
  }

  // For the root path on a subdomain, rewrite to the subdomain page
  // if (subdomain && pathname.startsWith('/')) {
  //   return NextResponse.rewrite(
  //     new URL(`/s/${subdomain}${pathname}${search}`, request.url)
  //   );
  // }

  // On the root domain, allow normal access
  return newResponse;
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /_next (Next.js internals)
     * 2. all root files inside /public (e.g. /favicon.ico)
     */
    '/((?!_next|[\\w-]+\\.\\w+).*)'
  ]
};
