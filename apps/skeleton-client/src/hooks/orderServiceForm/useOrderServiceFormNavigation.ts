'use client';

import { usePathname, useRouter } from 'next/navigation';

export function useOrderServiceFormNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const onChangeStep = (newStep: number) => {
    router.push(`${pathname}?currentStep=${newStep}`);
  };

  const returnToHomePage = () => {
    router.push('/');
  };

  return { onChangeStep, returnToHomePage };
}
