import Link from 'next/link';

import { robotoBold } from '@/settings/fontSetting';

type LogoProps = {
  color?: string;
};

export const Logo = ({ color = 'ring-3' }: LogoProps) => {
  return (
    <p className={`${robotoBold.className} text-${color}`}>
      <Link href="/">Timeslotter</Link>
    </p>
    // from https://thenounproject.com/icon/cleaning-111269/
  );
};
