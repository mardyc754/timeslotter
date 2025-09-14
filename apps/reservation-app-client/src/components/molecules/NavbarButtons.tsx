'use client';

import { useAuth } from '@/hooks/auth/useAuth';
import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { Button } from '@/components/atoms/buttons/Button';
import { NavbarButton } from '@/components/atoms/buttons/NavbarButton';

import { isEmployeeUser } from '@/utils/userUtils';

import { UserOptionsButton } from './buttons/UserOptionsButton';

export const NavbarButtons = () => {
  const { currentUser } = useAuth();
  const { basePath } = useSubdomainBase();

  // if (isPending) return null;

  return (
    <div className="flex w-full items-center justify-evenly">
      {(!currentUser || !isEmployeeUser(currentUser)) && (
        <NavbarButton href={`${basePath}/order-service`}>
          Order service
        </NavbarButton>
      )}
      <NavbarButton href={`${basePath}/check-reservation`}>
        Check reservation
      </NavbarButton>
      {!currentUser ? (
        <>
          <NavbarButton href={`${basePath}/sign-up`}>Sign up</NavbarButton>
          <Button name="signIn" href={`${basePath}/sign-in`}>
            Sign in
          </Button>
        </>
      ) : (
        <UserOptionsButton userData={currentUser} />
      )}
    </div>
  );
};
