import Link from 'next/link';

import { robotoBold } from '@/settings/fontSetting';

import type { Company } from '@/schemas/api/company';

type LogoProps = {
  data?: Company;
};

const Logo = ({ data }: LogoProps) => {
  return (
    <p className={`${robotoBold.className}`}>
      <Link href="/">{data?.name ?? ''}</Link>
    </p>
  );
};

export default Logo;
