'use client';

import Link from 'next/link';

import { robotoBold } from '@/settings/fontSetting';

import type { Company } from '@timeslotter/validation-schemas/api/company';

import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

type LogoProps = {
  data?: Company;
};

export const Logo = ({ data }: LogoProps) => {
  const { basePath } = useSubdomainBase();
  return (
    <p className={`${robotoBold.className}`}>
      <Link href={`${basePath}`}>{data?.name ?? ''}</Link>
    </p>
  );
};
