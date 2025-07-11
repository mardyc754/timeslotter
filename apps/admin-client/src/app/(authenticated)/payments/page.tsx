import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserAndCompanySsr } from '@/server/company';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { PaymentGatewayConfigForm } from '@/components/organisms/forms/PaymentGatewayConfigForm';

import { isAuthenticated } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Payment Gateway Settings | Timeslotter',
  description:
    'Configure payment gateway settings for your company in Timeslotter.'
};

const PaymentSettingsPage = async () => {
  const { companyData, userData } = await getCurrentUserAndCompanySsr();

  if (!isAuthenticated(userData)) {
    return redirect('/sign-in');
  }

  return (
    <WrapperWithHeading title="Payment gateway settings">
      {companyData && <PaymentGatewayConfigForm companyData={companyData} />}
    </WrapperWithHeading>
  );
};

export default PaymentSettingsPage;
