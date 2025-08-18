import { Company } from '@timeslotter/validation-schemas/api/company';

import { UserRole } from '@/common/constants';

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
