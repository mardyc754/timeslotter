import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { PaymentGatewayConfigForm } from '@/components/organisms/forms/PaymentGatewayConfigForm';

export const metadata: Metadata = {
  title: 'Payment Gateway Settings | Timeslotter',
  description:
    'Configure payment gateway settings for your company in Timeslotter.'
};

const PaymentSettingsPage = async () => {
  const { dehydratedState, companyData } = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  // if (!isAdminUser(userData)) {
  //   return redirect('/sign-in');
  // }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Payment gateway settings">
        <PaymentGatewayConfigForm companyData={companyData} />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default PaymentSettingsPage;
