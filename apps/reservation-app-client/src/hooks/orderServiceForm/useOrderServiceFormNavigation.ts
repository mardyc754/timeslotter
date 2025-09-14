'use client';

import { usePathname, useRouter } from 'next/navigation';

import { useSubdomainBase } from '../routes/useSubdomain';

export function useOrderServiceFormNavigation() {
  const { basePath } = useSubdomainBase();
  const router = useRouter();
  const pathname = usePathname();

  const onChangeStep = (newStep: number) => {
    router.push(`${pathname}?currentStep=${newStep}`);
  };

  const returnToHomePage = () => {
    router.push(`${basePath}/`);
  };

  return { onChangeStep, returnToHomePage };
}
