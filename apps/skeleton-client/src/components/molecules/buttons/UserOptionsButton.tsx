import {
  faCircleUser,
  faRightFromBracket
} from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';

import type { AuthenticatedUser } from '@timeslotter/validation-schemas/api/auth';

import { useLogout } from '@/hooks/auth/useLogout';
import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { getUserLabel } from '@/utils/userUtils';

import { UserRole } from '@/types/enums';

import { ButtonWithDropdown } from './ButtonWithDropdown';

interface UserOptionsButtonProps {
  userData: AuthenticatedUser;
}

export const UserOptionsButton = ({ userData }: UserOptionsButtonProps) => {
  const { logout } = useLogout();
  const { basePath } = useSubdomainBase();

  let profileHref = `${basePath}/`;

  switch (userData.role) {
    case UserRole.CLIENT:
      profileHref = `${basePath}/client/profile`;
      break;
    case UserRole.EMPLOYEE:
      profileHref = `${basePath}/employee/profile`;
      break;
    default:
      break;
  }

  return (
    <ButtonWithDropdown
      label={getUserLabel(userData)}
      dropdownItemsData={[
        {
          label: <Link href={profileHref}>Your profile</Link>,
          icon: faCircleUser
        },
        {
          label: <span onClick={logout}>Log out</span>,
          icon: faRightFromBracket
        }
      ]}
    />
  );
};
