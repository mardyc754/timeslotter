import { Company } from '@/schemas/company';

export type AdminJwtPayload = {
  id: number;
  email: string;
  companyId: Company['id'];
  subdomain: Company['subdomain'];
};
