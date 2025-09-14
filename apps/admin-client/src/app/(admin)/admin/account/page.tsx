import type { Metadata } from 'next';

import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeUserDataForm } from '@/components/organisms/forms/ChangeUserDataForm';

import { isAuthenticated } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Change Profile Data | Timeslotter',
  description: 'Change profile data'
};

export default async function AccountPage() {
  const currentUser = await getCurrentUserSsr();

  return (
    <WrapperWithHeading title="Change profile data">
      <ChangeUserDataForm
        initialUserData={
          isAuthenticated(currentUser)
            ? currentUser
            : {
                firstName: '',
                lastName: '',
                phone: ''
              }
        }
      />
    </WrapperWithHeading>
  );
}
