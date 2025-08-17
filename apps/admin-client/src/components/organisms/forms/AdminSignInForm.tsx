'use client';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@timeslotter/ui/components/ui/card';
import { FormProvider } from 'react-hook-form';

import { useLogin } from '@/hooks/auth/useLogin';

import { Button } from '@/components/atoms/buttons/Button';
import { RegularLink } from '@/components/atoms/links/RegularLink';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

interface LoginFormProps {
  redirectOnSuccessTo?: string;
}

export const AdminSignInForm = ({ redirectOnSuccessTo }: LoginFormProps) => {
  const { methods, onSubmit } = useLogin({
    redirectOnSuccessTo
  });

  const {
    formState: { errors, isSubmitting }
  } = methods;

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        <Card className="items-center space-y-1 px-4">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
          </CardHeader>
          <CardContent>
            <Textfield
              name="email"
              label="Email"
              type="email"
              errorLabel={errors.email?.message}
            />
            <Textfield
              name="password"
              label="Password"
              type="password"
              errorLabel={errors.password?.message}
            />
          </CardContent>
          <CardFooter className="flex flex-col space-y-2">
            <Button type="submit" disabled={isSubmitting} className="w-full">
              Sign in
            </Button>
            <p>
              {`Don't have an account? `}
              <RegularLink href="/sign-up">Sign up here</RegularLink>
            </p>
          </CardFooter>
        </Card>
      </form>
    </FormProvider>
  );
};
