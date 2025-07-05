export function extractSubdomainFromHeaders(
  headers: Record<string, string> | undefined
) {
  if (!headers) return undefined;

  let origin =
    // for the x-ssr-origin header, we need to extract the subdomain from the custom header since Next.js SSR mode does not provide the origin header
    headers['x-ssr-origin'] || headers['origin'] || headers['referer'];
  if (!origin) return undefined;

  console.log('Origin:', origin);

  const protocol = /^https?:\/\//i;
  if (protocol.test(origin)) {
    // Remove protocol (http:// or https://)
    origin = origin.replace(protocol, '');
  }

  return origin.split('.')[0]; // Extract the subdomain
}
