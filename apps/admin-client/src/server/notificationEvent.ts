import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getAllNotificationEvents } from '@/api/notificationEvent';

export async function getAllNotificationEventsSsr(tenantId: string) {
  const requestHandler = await ssrRequestHandler({
    'x-tenant-id': tenantId
  });

  return await requestHandler.handle(getAllNotificationEvents());
}
