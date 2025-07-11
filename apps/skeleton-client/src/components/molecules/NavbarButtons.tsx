'use client';

import { useAuth } from '@/hooks/auth/useAuth';

import { Button } from '@/components/atoms/buttons/Button';
import { NavbarButton } from '@/components/atoms/buttons/NavbarButton';

import { isEmployeeUser } from '@/utils/userUtils';

import { UserOptionsButton } from './buttons/UserOptionsButton';

export const NavbarButtons = () => {
  const { currentUser, isPending } = useAuth();

  // if (isPending) return null;

  return (
    <div className="flex w-full items-center justify-evenly">
      {(!currentUser || !isEmployeeUser(currentUser)) && (
        <NavbarButton href="/order-service">Order service</NavbarButton>
      )}
      <NavbarButton href="/check-reservation">Check reservation</NavbarButton>
      {!currentUser ? (
        <>
          <NavbarButton href="/sign-up">Sign up</NavbarButton>
          <Button name="signIn" href="/sign-in">
            Sign in
          </Button>
        </>
      ) : (
        <UserOptionsButton userData={currentUser} />
      )}
    </div>
  );
};
