'use client';

import { FormProvider } from 'react-hook-form';

import { useChangeUserData } from '@/hooks/auth/useChangeUserData';

import { Button } from '@/components/atoms/buttons/Button';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

export const ChangeUserDataForm = () => {
  const { methods, onSubmit, errors, isSubmitting } = useChangeUserData();

  return (
    <FormProvider {...methods}>
      <form
        className="grid max-w-sm grid-rows-4 items-start space-y-1 p-4"
        onSubmit={onSubmit}
      >
        <Textfield
          name="firstName"
          label="First name"
          className="rounded-md border-2 border-input"
          errorLabel={errors.firstName?.message}
        />
        <Textfield
          name="lastName"
          label="Last name"
          className="rounded-md border-2 border-input"
          errorLabel={errors.lastName?.message}
        />
        <PhoneNumberInput
          name="phone"
          label="Phone number"
          className="rounded-md border-2 border-input"
          errorLabel={errors.phone?.message}
        />
        <div className="py-4">
          <Button type="submit" disabled={isSubmitting} className="w-24">
            Save
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
