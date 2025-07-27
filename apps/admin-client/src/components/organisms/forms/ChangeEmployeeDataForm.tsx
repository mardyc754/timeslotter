'use client';

import type { EmployeeWithServices } from '@timeslotter/validation-schemas/api/employee';
import { useRouter } from 'next/navigation';
import { FormProvider } from 'react-hook-form';

import { useChangeEmployeeData } from '@/hooks/employee/mutations';

import { Button } from '@/components/atoms/buttons/Button';
import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';

import { ServicesMultiSelect } from '../form-fields/ServicesMultiSelect';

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
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 space-y-4">
          <Card className="items-start space-y-1 px-4">
            <CardHeader>
              <Heading2>General data</Heading2>
            </CardHeader>
            <CardContent className="grid max-w-sm grid-rows-3">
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
              <PhoneNumberInput
                label="Phone"
                name="phone"
                placeholder="Phone"
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Heading2>Assigned services</Heading2>
            </CardHeader>
            <CardContent>
              <ServicesMultiSelect
                allServices={allServices ?? []}
                defaultServices={employeeData.services}
                name="services"
              />
              <CardFooter className="py-4">
                {errors.services?.root?.message && (
                  <ErrorLabel>{errors.services.root?.message}</ErrorLabel>
                )}
              </CardFooter>
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-end py-4">
          <Button className="w-28" type="submit">
            Save
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
