import type { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { CreateServiceExtraRequirementForm } from '@/components/organisms/forms/CreateServiceExtraRequirementForm';

export const metadata: Metadata = {
  title: 'Create Service Extra Requirement | Timeslotter',
  description: 'Professional services'
};

const CreateServiceExtraRequirementPage = async () => {
  return (
    <WrapperWithHeading title="Create Service Extra Requirement">
      <CreateServiceExtraRequirementForm />
    </WrapperWithHeading>
  );
};

export default CreateServiceExtraRequirementPage;
