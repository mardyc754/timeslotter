import type { Request } from 'express';

import type { Company } from '@/schemas/company';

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
