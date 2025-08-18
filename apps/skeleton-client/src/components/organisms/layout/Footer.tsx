import type { Company } from '@timeslotter/validation-schemas/api/company';

import { Logo } from '@/components/atoms/logo/Logo';
import { SmallTypography } from '@/components/atoms/typography/regular-text/SmallTypography';

// import { FooterButtons } from '@/components/molecules/FooterButtons';
import { extractContactDataFromCompany } from '@/utils/companyUtils';

type FooterProps = {
  companyData?: Company;
};

export const Footer = ({ companyData }: FooterProps) => {
  return (
    <footer className="bg-secondary text-secondary-foreground flex flex-col p-0">
      <div className="flex items-center justify-between px-16 py-10">
        <Logo data={companyData} />
      </div>
      {/* <FooterButtons /> */}
      <div className="border-background flex justify-between border-t-2 px-16 py-4">
        <SmallTypography>&copy; 2024 All rights reserved</SmallTypography>
        {companyData && (
          <SmallTypography>
            {extractContactDataFromCompany(companyData)}
          </SmallTypography>
        )}
      </div>
    </footer>
  );
};
