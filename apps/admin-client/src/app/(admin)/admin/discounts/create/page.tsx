import type { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { CreateFrequencyForm } from '@/components/organisms/forms/CreateFrequencyForm';

export const metadata: Metadata = {
  title: 'Create discount | Timeslotter Admin',
  description: 'Create discount'
};

const CreateDiscountDataPage = () => {
  return (
    <WrapperWithHeading title="Create discount">
      <CreateFrequencyForm />
    </WrapperWithHeading>
  );
};

export default CreateDiscountDataPage;
