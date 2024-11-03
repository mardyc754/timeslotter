import Link from "next/link";

import { robotoBold } from "@timeslotter/common-frontend/utils/fontSetting";

type LogoProps = {
  color?: string;
};

export const Logo = ({ color = "ring" }: LogoProps) => {
  return (
    <p className={`${robotoBold.className} text-${color}`}>
      <Link href="/">Clean and Tidy</Link>
    </p>
    // from https://thenounproject.com/icon/cleaning-111269/
  );
};

export default Logo;
