import type { Frequency } from '@timeslotter/validation-schemas/api/frequency';

import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getFrequency } from '@/api/frequencies';

export async function getFrequencySsr(
  frequencyId: Frequency['id'],
  tenantId: string
) {
  const requestHandler = await ssrRequestHandler({
    'x-tenant-id': tenantId
  });

  return await requestHandler.handle(getFrequency(frequencyId));
}
