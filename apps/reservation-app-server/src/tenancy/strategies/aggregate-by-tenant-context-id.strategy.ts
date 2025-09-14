import { BadRequestException } from '@nestjs/common';
import {
  ContextId,
  ContextIdFactory,
  ContextIdStrategy,
  HostComponentInfo
} from '@nestjs/core';
import { Request } from 'express';

const tenants = new Map<string, ContextId>();

export class AggregateByTenantContextIdStrategy implements ContextIdStrategy {
  attach(contextId: ContextId, request: Request) {
    let tenantId: string | undefined;

    tenantId = request.headers['x-tenant-id'] as string;
    if (request.url.startsWith('/reservation-app/auth/google')) {
      tenantId =
        (request.query.tenantId as string) ?? (request.query.state as string);
    }

    if (!tenantId) {
      throw new BadRequestException(
        'Tenant ID not found in request headers. Please provide a valid tenant ID.'
      );
    }
    let tenantSubTreeId: ContextId;

    if (tenants.has(tenantId)) {
      tenantSubTreeId = tenants.get(tenantId)!;
    } else {
      tenantSubTreeId = ContextIdFactory.create();
      tenants.set(tenantId, tenantSubTreeId);
    }

    // If tree is not durable, return the original "contextId" object
    return {
      resolve: (info: HostComponentInfo) =>
        info.isTreeDurable ? tenantSubTreeId : contextId,
      payload: { tenantId, url: request.url }
    };
  }
}
