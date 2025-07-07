import { Company } from '@/schemas/company';

export type DatabaseInfo = {
  databaseUrl: string;
  id: Company['id'];
};

export type DatabaseInfoWithSubdomain = DatabaseInfo & {
  subdomain: Company['subdomain'];
};
