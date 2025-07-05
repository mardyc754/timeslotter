import { headers } from 'next/headers';

import { getAllNotificationEvents } from '@/api/notificationEvent';

export async function getAllNotificationEventsSsr() {
  return await getAllNotificationEvents({
    'x-is-ssr': 'true', // Custom header to indicate SSR request
    cookie: (await headers()).get('cookie') ?? ''
  });
}
