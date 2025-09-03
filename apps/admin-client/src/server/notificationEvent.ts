import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getAllNotificationEvents } from '@/api/notificationEvent';

export async function getAllNotificationEventsSsr() {
  const requestHandler = await ssrRequestHandler();

  return await requestHandler.handle(getAllNotificationEvents());
}
