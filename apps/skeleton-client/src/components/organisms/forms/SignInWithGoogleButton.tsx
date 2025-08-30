'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { use, useCallback } from 'react';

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
    window.location.href = `${process.env.NEXT_PUBLIC_SKELETON_BACKEND_BASE_URL}/auth/google?tenantId=${subdomain}`;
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
