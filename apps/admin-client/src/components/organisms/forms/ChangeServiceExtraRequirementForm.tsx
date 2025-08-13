'use client';

import type { ServiceExtraRequirement } from '@timeslotter/validation-schemas/api/services';
import { useRouter } from 'next/navigation';

import { useChangeServiceExtraRequirementData } from '@/hooks/service-extra-requirements/mutations';

import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type ChangeServiceDataExtraRequirementFormProps = {
  data: ServiceExtraRequirement;
};

export const ChangeServiceExtraRequirementForm = ({
  data
}: ChangeServiceDataExtraRequirementFormProps) => {
  const router = useRouter();

  const { methods, errors, onSubmit } = useChangeServiceExtraRequirementData({
    data,
    onSuccess: () => {
      router.push('/admin/service-extra-requirements');
    }
  });

  return (
    <FormCard
      formId="changeServiceExtraRequirementDataForm"
      cardTitle="General data"
      methods={methods}
      onSubmit={onSubmit}
    >
      <Textfield
        label="Name"
        name="name"
        placeholder="Service extra requirement name"
        errorLabel={errors.name?.message}
      />
      <Textfield
        label="Description"
        name="description"
        placeholder="Service extra requirement description"
        errorLabel={errors.description?.message}
      />
      <Textfield
        label="Price for requirement"
        name="price"
        placeholder="Price for requirement"
        errorLabel={errors.price?.message}
      />
    </FormCard>
  );
};
