'use client';

import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';
import { LargeTypography } from '@/components/atoms/typography/regular-text/LargeTypography';

type HeroSectionProps = {
  services: BasicServiceData[];
  companyData: Company;
};

export const HeroSection = ({ companyData }: HeroSectionProps) => {
  return (
    <div className="bg-secondary relative flex flex-1 flex-col">
      {/* <Image
        alt="Living room"
        src={HeroSectionImage}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
          filter: 'brightness(0.7) contrast(0.8)'
        }}
      /> */}
      <div className="z-10 flex w-full flex-1 flex-col justify-center space-y-8 md:p-16">
        <Heading1 textSize="text-5xl">
          {companyData?.homepageMainTitle ?? ''}
        </Heading1>
        <LargeTypography>{companyData?.homepageSubTitle ?? ''}</LargeTypography>
      </div>
    </div>
  );
};
