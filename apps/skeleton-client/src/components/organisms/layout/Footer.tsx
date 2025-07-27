import type { Company } from '@timeslotter/validation-schemas/api/company';

import { Logo } from '@/components/atoms/logo/Logo';
import { SmallTypography } from '@/components/atoms/typography/regular-text/SmallTypography';
import { FooterButtons } from '@/components/molecules/FooterButtons';

type FooterProps = {
  companyData?: Company;
};

export const Footer = ({ companyData }: FooterProps) => {
  return (
    <footer className="flex flex-col bg-slate-900 p-0 text-white shadow-md">
      <div className="flex flex-col items-center px-16 py-10">
        <Logo data={companyData} />
      </div>
      <FooterButtons />
      <div className="border-t-2 border-white px-16 py-4">
        <SmallTypography>&copy; 2024 All rights reserved</SmallTypography>
      </div>
    </footer>
  );
};
