'use client';

import { SidebarFooter as ShadcnSidebarFooter } from '@timeslotter/ui/components/ui/sidebar';
import type { AdminAppUser } from '@timeslotter/validation-schemas/api/auth';

import { useAuth } from '@/hooks/auth/useAuth';

import { isAuthenticated } from '@/utils/userUtils';

import { UserDropdown } from './UserDropdown';

type SidebarFooterProps = {
  initialUserData: AdminAppUser;
};
export const SidebarFooter = ({ initialUserData }: SidebarFooterProps) => {
  const { currentUser } = useAuth();
  const user = currentUser ?? initialUserData;

  return (
    <ShadcnSidebarFooter>
      {isAuthenticated(user) && <UserDropdown userData={user} />}
    </ShadcnSidebarFooter>
  );
};
