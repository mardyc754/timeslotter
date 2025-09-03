'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';

import { useChangeEmailServerConfig } from '@/hooks/email-server-config/mutations';

import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type EmailServerFormProps = {
  companyData: FullCompany;
};

export const EmailServerForm = ({ companyData }: EmailServerFormProps) => {
  const { methods, errors, onSubmit } = useChangeEmailServerConfig({
    companyData
  });

  return (
    <FormCard
      formId="emailServerForm"
      cardTitle="Configure Email Server"
      methods={methods}
      onSubmit={onSubmit}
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
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder="Port"
        errorLabel={errors.port?.message}
      />
      <FormCheckbox label="Secure" name="secure" caption="Use SSL" />
      <Textfield
        label="Username"
        name="authUser"
        placeholder="Username"
        errorLabel={errors.authUser?.message}
      />
      <Textfield
        label="Password"
        name="authPassword"
        type="password"
        placeholder="Password"
        errorLabel={errors.authPassword?.message}
      />
    </FormCard>
  );
};
