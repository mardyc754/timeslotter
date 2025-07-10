import { getCurrentUser } from '@/api/auth';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';

export async function getCurrentUserSsr() {
  const requestHandler = await ssrRequestHandler();
  return await requestHandler.handle(getCurrentUser());
}
