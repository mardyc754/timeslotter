'use client';

import type { EmployeeWithServices } from '@timeslotter/validation-schemas/api/employee';
import { useRouter } from 'next/navigation';

import { useChangeEmployeeData } from '@/hooks/employee/mutations';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { ServicesMultiSelect } from '../form-fields/ServicesMultiSelect';
import { FormCard } from '../layout/FormCard';

type ChangeEmployeeDataFormProps = {
  employeeData: EmployeeWithServices;
};

export const ChangeEmployeeDataForm = ({
  employeeData
}: ChangeEmployeeDataFormProps) => {
  const router = useRouter();

  const {
    services: allServices,
    methods,
    errors,
    onSubmit
  } = useChangeEmployeeData({
    employeeData,
    onSuccess: () => {
      router.push('/admin/employees');
    }
  });

  return (
    <FormCard
      formId="changeEmployeeDataForm"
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
        <PhoneNumberInput label="Phone" name="phone" placeholder="Phone" />
      </div>
      <div>
        <div className="py-8">
          <Heading2>Assigned services</Heading2>
        </div>
        <ServicesMultiSelect allServices={allServices ?? []} name="services" />
      </div>

      {errors.services?.root?.message && (
        <ErrorLabel>{errors.services.root?.message}</ErrorLabel>
      )}
    </FormCard>
  );
};
