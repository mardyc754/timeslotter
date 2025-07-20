import type { Metadata } from 'next';

import { getCurrentUserAndCompanySsr } from '@/server/company';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { PaymentGatewayConfigForm } from '@/components/organisms/forms/PaymentGatewayConfigForm';

export const metadata: Metadata = {
  title: 'Payment Gateway Settings | Timeslotter',
  description:
    'Configure payment gateway settings for your company in Timeslotter.'
};

const PaymentSettingsPage = async () => {
  const { companyData } = await getCurrentUserAndCompanySsr();

  return (
    <WrapperWithHeading title="Payment gateway settings">
      {companyData && <PaymentGatewayConfigForm companyData={companyData} />}
    </WrapperWithHeading>
  );
};

export default PaymentSettingsPage;
