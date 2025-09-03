'use client';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@timeslotter/ui/components/ui/card';
import { FormProvider } from 'react-hook-form';

import { useRegister } from '@/hooks/auth/useRegister';

import { Button } from '@/components/atoms/buttons/Button';
import { RegularLink } from '@/components/atoms/links/RegularLink';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

interface RegistrationFormProps {
  redirectOnSuccessTo?: string;
}

export const AdminSignUpForm = ({
  redirectOnSuccessTo
}: RegistrationFormProps) => {
  const { onSubmit, methods } = useRegister({ redirectOnSuccessTo });

  const {
    formState: { errors, isSubmitting }
  } = methods;

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        <Card className="space-y-4 px-4">
          <CardHeader>
            <Heading2>Sign up</Heading2>
          </CardHeader>
          <CardContent className="grid grid-cols-6 grid-rows-4 gap-2">
            <Textfield
              wrapperProps="col-span-3"
              name="firstName"
              label="First Name"
              errorLabel={errors.firstName?.message}
            />
            <Textfield
              wrapperProps="col-span-3"
              name="lastName"
              label="Last Name"
              errorLabel={errors.lastName?.message}
            />
            <Textfield
              wrapperProps="col-span-6"
              name="email"
              label="Email"
              type="email"
              errorLabel={errors.email?.message}
            />
            <Textfield
              wrapperProps="col-span-6"
              name="password"
              label="Password"
              type="password"
              errorLabel={errors.password?.message}
            />
            <Textfield
              wrapperProps="col-span-6"
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              errorLabel={errors.confirmPassword?.message}
            />
          </CardContent>
          <CardFooter className="flex flex-col space-y-2">
            <Button type="submit" disabled={isSubmitting} className="w-full">
              Sign up
            </Button>
            <p>
              {`Already have an account? `}
              <RegularLink href="/sign-in">Sign in here</RegularLink>
            </p>
          </CardFooter>
        </Card>
      </form>
    </FormProvider>
  );
};
