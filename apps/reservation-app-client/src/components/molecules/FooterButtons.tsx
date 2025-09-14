'use client';

import { useAuth } from '@/hooks/auth/useAuth';
import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { NavbarButton } from '@/components/atoms/buttons/NavbarButton';

export const FooterButtons = () => {
  const { currentUser } = useAuth();
  const { basePath } = useSubdomainBase();

  return (
    <div className="flex w-full flex-col items-center justify-center p-10 sm:flex-row sm:justify-evenly">
      <NavbarButton href={`${basePath}/order-service`}>
        Order service
      </NavbarButton>
      <NavbarButton href={`${basePath}/check-reservation`}>
        Check reservation
      </NavbarButton>
      {!currentUser && (
        <NavbarButton href={`${basePath}/sign-up`}>Registration</NavbarButton>
      )}
    </div>
  );
};
