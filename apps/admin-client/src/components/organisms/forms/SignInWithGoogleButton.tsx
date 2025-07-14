'use client';

// import { useEnv } from '@/providers/EnvProvider';
import { cn } from '@/lib/shadcn';

import { Button } from '@/components/atoms/buttons/Button';

type SignInWithGoogleButtonProps = {
  label?: string;
};

export const SignInWithGoogleButton = ({
  label = 'Sign in with Google'
}: SignInWithGoogleButtonProps) => {
  // const env = useEnv();

  const onClick = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL}/auth/google`;
  };
  return (
    <Button
      type="submit"
      className={cn('w-40 bg-white text-black hover:bg-slate-100')}
      onClick={onClick}
    >
      {label}
    </Button>
  );
};
