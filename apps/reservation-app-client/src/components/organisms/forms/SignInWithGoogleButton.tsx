'use client';

import { useCallback } from 'react';

import { cn } from '@/lib/shadcn';

import { Button } from '@/components/atoms/buttons/Button';

type SignInWithGoogleButtonProps = {
  label?: string;
  subdomain: string;
};

export const SignInWithGoogleButton = ({
  label = 'Sign in with Google',
  subdomain
}: SignInWithGoogleButtonProps) => {
  const onClick = useCallback(() => {
    window.location.href = `${process.env.NEXT_PUBLIC_RESERVATION_APP_BACKEND_BASE_URL}/reservation-app/auth/google?tenantId=${subdomain}`;
  }, [subdomain]);

  return (
    <Button
      type="submit"
      variant="outline"
      className={cn('w-40 bg-white text-black hover:bg-slate-100')}
      onClick={onClick}
    >
      {label}
    </Button>
  );
};
