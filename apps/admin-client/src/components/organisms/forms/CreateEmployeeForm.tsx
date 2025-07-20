'use client';

import { useRouter } from 'next/navigation';
import { FormProvider } from 'react-hook-form';

import { useCreateEmployee } from '@/hooks/employee/mutations';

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

export const CreateEmployeeForm = () => {
  const router = useRouter();

  const { services, methods, errors, onSubmit } = useCreateEmployee({
    onSuccess: () => {
      router.push('/admin/employees');
    }
  });

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 space-y-4">
          <Card className="space-y-1 px-4">
            <CardHeader>
              <Heading2>General data</Heading2>
            </CardHeader>
            <CardContent className="grid max-w-xl grid-rows-7">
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
              <PhoneNumberInput
                label="Phone"
                name="phone"
                placeholder="Phone"
              />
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
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Heading2>Assigned services</Heading2>
            </CardHeader>
            <CardContent>
              <ServicesMultiSelect
                allServices={services ?? []}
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
            Create
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
