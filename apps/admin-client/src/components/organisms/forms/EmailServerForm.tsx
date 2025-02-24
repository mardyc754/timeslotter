'use client';

import { useForm } from 'react-hook-form';

import {
  EmailServerData,
  emailServerDataResolver
} from '@/schemas/forms/company';

import { FormCheckbox } from '@/components/atoms/forms';
import { Textfield } from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';

export const EmailServerForm = () => {
  const methods = useForm<EmailServerData>({
    resolver: emailServerDataResolver
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  return (
    <FormCard
      cardTitle="Configure Email Server"
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        e?.preventDefault();
        console.log(data); // TODO: to be changed

        // mutation.mutate(data);
      })}
    >
      <Textfield
        label="Host"
        name="host"
        placeholder="Host"
        errorLabel={errors.host?.message}
      />
      <Textfield
        label="Port"
        name="port"
        defaultValue="587"
        type="number"
        placeholder="Port"
        errorLabel={errors.port?.message}
      />
      <FormCheckbox label="Use SSL" name="useSSL" caption="Use SSL" />
      <Textfield
        label="Username"
        name="username"
        placeholder="Username"
        errorLabel={errors.username?.message}
      />
      <Textfield
        label="Password"
        name="password"
        type="password"
        placeholder="Password"
        errorLabel={errors.password?.message}
      />
    </FormCard>
  );
};
