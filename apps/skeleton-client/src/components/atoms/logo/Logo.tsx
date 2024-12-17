'use client';

import Link from 'next/link';

import { robotoBold } from '@/settings/fontSetting';

import { useCompany } from '@/hooks/company/useCompany';

type LogoProps = {
  color?: string;
};

const Logo = ({ color = 'ring' }: LogoProps) => {
  const { data } = useCompany(1);

  return (
    <p className={`${robotoBold.className} text-${color}`}>
      <Link href="/">{data?.name ?? ''}</Link>
    </p>
    // from https://thenounproject.com/icon/cleaning-111269/
  );
};

export default Logo;
