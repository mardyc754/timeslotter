import type { ServiceExtraRequirement } from '@timeslotter/validation-schemas/api/services';

import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getServiceExtraRequirement } from '@/api/service-extra-requirements';

export async function getServiceExtraRequirementSsr(
  serviceExtraRequirementId: ServiceExtraRequirement['id'],
  tenantId: string
) {
  const requestHandler = await ssrRequestHandler({
    'x-tenant-id': tenantId
  });

  return await requestHandler.handle(
    getServiceExtraRequirement(serviceExtraRequirementId)
  );
}
