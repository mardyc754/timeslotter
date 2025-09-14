import { getCookie, setCookie } from 'cookies-next/server';
import { type NextRequest, NextResponse } from 'next/server';

import { getCurrentUserSsr } from './server/user';
import { isAuthenticated } from './utils/userUtils';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/api')) {
    // eslint-disable-next-line no-console
    console.log('Middleware: API request detected', pathname);
    // if sending a request to /api/...
    const newResponse = NextResponse.next(); // prepare a new response

    const authToken = await getCookie('adminAuthToken', {
      req: request
    });

    if (authToken) {
      await setCookie('adminAuthToken', authToken, {
        res: newResponse
      });
    }

    return newResponse; // return the modified response
  }

  if (pathname.startsWith('/admin')) {
    const userData = await getCurrentUserSsr();

    if (!isAuthenticated(userData)) {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match api routes
     */
    '/api/:path*',
    '/admin/:path*'
  ]
};
