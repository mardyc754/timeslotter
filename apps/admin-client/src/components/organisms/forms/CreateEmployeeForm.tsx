'use client';

import { useRouter } from 'next/navigation';

import { useCreateEmployee } from '@/hooks/employee/mutations';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { ServicesMultiSelect } from '../form-fields/ServicesMultiSelect';
import { FormCard } from '../layout/FormCard';

export const CreateEmployeeForm = () => {
  const router = useRouter();

  const { services, methods, errors, onSubmit } = useCreateEmployee({
    onSuccess: () => {
      router.push('/admin/employees');
    }
  });

  return (
    <FormCard
      formId="createEmployeeForm"
      cardTitle="General data"
      cardContentClassName="lg:grid-cols-1"
      methods={methods}
      onSubmit={onSubmit}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8">
        <Textfield
          label="First Name"
          name="firstName"
          placeholder="First Name"
          errorLabel={errors.firstName?.message}
        />
        <Textfield
          label="Last Name"
          name="lastName"
          placeholder="Last Name"
          errorLabel={errors.lastName?.message}
        />
        <Textfield
          label="Email"
          name="email"
          type="email"
          placeholder="Email"
          errorLabel={errors.email?.message}
        />
        <PhoneNumberInput label="Phone" name="phone" placeholder="Phone" />
        <Textfield
          type="password"
          label="Password"
          name="password"
          placeholder="Password"
          errorLabel={errors.password?.message}
        />
        <Textfield
          type="password"
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm Password"
          errorLabel={errors.confirmPassword?.message}
        />
      </div>

      <div className="py-4">
        <Heading2>Assigned services</Heading2>
      </div>

      <ServicesMultiSelect allServices={services ?? []} name="services" />

      {errors.services?.root?.message && (
        <ErrorLabel>{errors.services.root?.message}</ErrorLabel>
      )}
    </FormCard>
  );
};
