'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';

import {
  useChangeEmailServerConfig,
  useEmailServerFormReset
} from '@/hooks/email-server-config/mutations';

import { Button } from '@/components/atoms/buttons/Button';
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
  const { onReset } = useEmailServerFormReset({
    companyData
  });

  return (
    <FormCard
      formId="emailServerForm"
      cardTitle="Configure Email Server"
      methods={methods}
      onSubmit={onSubmit}
      additionalFooterContent={
        <Button
          variant="destructive"
          type="button"
          disabled={!companyData.emailServerConfig}
          onClick={async () => {
            await onReset();
            methods.reset();
          }}
        >
          Reset
        </Button>
      }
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
      <FormCheckbox label="Secure" name="secure" caption="Use SSL" />
    </FormCard>
  );
};
