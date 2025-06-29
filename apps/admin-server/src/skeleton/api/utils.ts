export function extractCookies(headers?: Record<string, string>) {
  if (!headers || !headers.cookie) return '';

  // get adminAuthToken from cookies
  const cookies = headers.cookie.split(';').map((cookie) => cookie.trim());
  const adminAuthToken = cookies.find((cookie) =>
    cookie.startsWith('adminAuthToken=')
  );
  return adminAuthToken ?? '';
}
