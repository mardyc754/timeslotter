import { UserRole } from '@/common/constants';

import { Company } from '@/schemas/company';

export type AdminJwtPayload = {
  id: number;
  email: string;
  companyId: Company['id'];
  subdomain: Company['subdomain'];
};

export type SkeletonJwtPayload = {
  userId: number;
  email: string;
  role: UserRole;
};
