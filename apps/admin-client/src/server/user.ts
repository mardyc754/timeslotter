import { headers } from 'next/headers';

import { getCurrentUser } from '@/api/auth';

export async function getCurrentUserSsr() {
  return await getCurrentUser({
    Cookie: (await headers()).get('cookie') ?? '',
    'x-is-ssr': 'true' // Custom header to indicate SSR request
  });
}
