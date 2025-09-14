import type { Metadata } from 'next';

import { getAllThemePalettesSsr } from '@/server/theme-palette';
import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeCompanyDataForm } from '@/components/organisms/forms/ChangeCompanyDataForm';
import { CreateCompanyDataForm } from '@/components/organisms/forms/CreateCompanyDataForm';

import { isAuthenticated } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Change General Data | Timeslotter',
  description: 'Change general data'
};

export default async function GeneralInfo() {
  const userData = await getCurrentUserSsr();
  const themePalettes = await getAllThemePalettesSsr();

  return (
    <WrapperWithHeading title="General Settings">
      {isAuthenticated(userData) && userData?.company ? (
        <ChangeCompanyDataForm
          companyData={userData?.company}
          themePalettes={themePalettes}
        />
      ) : (
        <CreateCompanyDataForm themePalettes={themePalettes} />
      )}
    </WrapperWithHeading>
  );
}
