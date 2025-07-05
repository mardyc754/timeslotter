import { getCookie, setCookie } from 'cookies-next/server';
import { type NextRequest, NextResponse } from 'next/server';

// TODO: change on production
const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? 'localhost:3000';

function extractSubdomain(request: NextRequest) {
  const url = request.url;
  const host = request.headers.get('host') ?? '';
  const hostname = host.split(':')[0] ?? '';

  // Local development environment
  if (url.includes('localhost') || url.includes('127.0.0.1')) {
    // Try to extract subdomain from the full URL
    const fullUrlMatch = /http:\/\/([^.]+)\.localhost/.exec(url);
    if (fullUrlMatch?.[1]) {
      return fullUrlMatch[1];
    }

    // Fallback to host header approach
    if (hostname.includes('.localhost')) {
      return hostname.split('.')[0];
    }

    return null;
  }

  // Production environment
  const rootDomainFormatted = rootDomain.split(':')[0];

  // Handle preview deployment URLs (tenant---branch-name.vercel.app)
  if (hostname.includes('---') && hostname.endsWith('.vercel.app')) {
    const parts = hostname.split('---');
    return parts.length > 0 ? parts[0]! : null;
  }

  // Regular subdomain detection
  const isSubdomain =
    hostname !== rootDomainFormatted &&
    hostname !== `www.${rootDomainFormatted}` &&
    hostname.endsWith(`.${rootDomainFormatted}`);

  return isSubdomain ? hostname.replace(`.${rootDomainFormatted}`, '') : null;
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const subdomain = extractSubdomain(request);

  // attach authToken to client side requests if available
  if (pathname.startsWith('/api')) {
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
