import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { Request } from 'express';

export type RequestWithDatabase = Request & {
  body?: {
    subdomain: string;
  };
  database: DatabaseInfoWithSubdomain;
  headers: Record<string, string>;
};

export type DatabaseInfo = {
  databaseUrl: string;
  id: Company['id'];
};

export type DatabaseInfoWithSubdomain = DatabaseInfo & {
  subdomain: Company['subdomain'];
};

export type AggregatedByTenantIdRequest = { tenantId: string; url: string };
