/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/api/:path*', // get everything after /api/
        destination: `${process.env.SSR_ADMIN_BACKEND_BASE_URL}/admin/:path*` // send it to your API
      }
    ];
  }
};

export default nextConfig;
