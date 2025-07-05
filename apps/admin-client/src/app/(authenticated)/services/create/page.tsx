import type { Metadata } from 'next';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { CreateServiceForm } from '@/components/organisms/forms/CreateServiceForm';

export const metadata: Metadata = {
  title: 'Create Service | Clean and Tidy',
  description: 'Professional cleaning services'
};

const CreateServicePage = async () => {
  await redirectIfUnauthenticated();

  return (
    <WrapperWithHeading title="Create Service">
      <CreateServiceForm />
    </WrapperWithHeading>
  );
};

export default CreateServicePage;
