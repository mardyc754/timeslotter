import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getAllThemePalettes } from '@/api/theme-palette';

export async function getAllThemePalettesSsr() {
  const requestHandler = await ssrRequestHandler();

  return await requestHandler.handle(getAllThemePalettes());
}
