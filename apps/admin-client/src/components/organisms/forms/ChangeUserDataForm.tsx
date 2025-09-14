'use client';

import type { ChangeUserData } from '@timeslotter/validation-schemas/forms/auth';

import { useChangeUserData } from '@/hooks/auth/useChangeUserData';

import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type ChangeUserDataForm = {
  initialUserData: ChangeUserData;
};
export const ChangeUserDataForm = ({ initialUserData }: ChangeUserDataForm) => {
  const { methods, onSubmit, errors } = useChangeUserData({
    initialData: initialUserData
  });

  return (
    <FormCard
      formId="changeProfileDataForm"
      cardTitle="Change Profile Data"
      methods={methods}
      onSubmit={onSubmit}
    >
      <Textfield
        name="firstName"
        label="First name"
        errorLabel={errors.firstName?.message}
      />
      <Textfield
        name="lastName"
        label="Last name"
        errorLabel={errors.lastName?.message}
      />
      <PhoneNumberInput
        name="phone"
        label="Phone number"
        errorLabel={errors.phone?.message}
      />
    </FormCard>
  );
};
