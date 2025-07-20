import { getCookie, setCookie } from 'cookies-next/server';
import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/api')) {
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

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match api routes
     */
    '/api/:path*'
  ]
};
