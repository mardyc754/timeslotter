'use client';

import { FormProvider } from 'react-hook-form';

import { useLogin } from '@/hooks/auth/useLogin';

import { Button } from '@/components/atoms/buttons';
import { Textfield } from '@/components/molecules/form-fields';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';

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
            <CardTitle>Sign-in</CardTitle>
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
          <CardFooter>
            <Button type="submit" disabled={isSubmitting} className="w-full">
              Sign in
            </Button>
          </CardFooter>
        </Card>
      </form>
    </FormProvider>
  );
};
