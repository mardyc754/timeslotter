import { Metadata } from 'next';

import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { BookingRulesForm } from '@/components/organisms/forms/BookingRulesForm';

import { isAuthenticated } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Change Booking Rules | Timeslotter',
  description: 'Change booking rules'
};

export default async function BookingRules() {
  const userData = await getCurrentUserSsr();

  return (
    <WrapperWithHeading title="Booking Rules">
      {isAuthenticated(userData) && userData.company && (
        <BookingRulesForm companyData={userData.company} />
      )}
    </WrapperWithHeading>
  );
}
