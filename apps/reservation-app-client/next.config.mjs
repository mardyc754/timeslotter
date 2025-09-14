/** @type {import("next").NextConfig} */
const config = {
  output: 'standalone',
  reactStrictMode: true,
  // your other config...
  // eslint-disable-next-line @typescript-eslint/require-await
  async rewrites() {
    return [
      {
        // source: '/api/:path*',
        source: '/s/:subdomain/api/:path*', // get everything after /s/:subdomain/api/ - a little hack that makes it possible for middleware to detect auth token cookie per tenant
        // destination: `${process.env.PUBLIC_BACKEND_BASE_URL}/:path*` // send it to your API
        destination: `${process.env.SSR_RESERVATION_APP_BACKEND_BASE_URL}/reservation-app/:path*` // send it to your API
      }
    ];
  }

  /**
   * If you have `experimental: { appDir: true }` set, then you must comment the below `i18n` config
   * out.
   *
   * @see https://github.com/vercel/next.js/issues/41980
   */
  // i18n: {
  //   locales: ['en'],
  //   defaultLocale: 'en'
  // },
  // eslint-disable-next-line @typescript-eslint/require-await
};

export default config;
