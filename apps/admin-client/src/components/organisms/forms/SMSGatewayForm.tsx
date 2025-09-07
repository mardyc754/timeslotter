'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';

import { useChangeSmsGatewayConfig } from '@/hooks/sms-gateway-config/mutations';

import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type SMSGatewayFormProps = {
  companyData: FullCompany;
};

export const SMSGatewayForm = ({ companyData }: SMSGatewayFormProps) => {
  const { methods, onSubmit, errors } = useChangeSmsGatewayConfig({
    companyData
  });

  return (
    <FormCard
      formId="smsGatewayForm"
      cardTitle="Configure SMS Gateway"
      methods={methods}
      onSubmit={onSubmit}
    >
      <Textfield
        type="password"
        label="Enter Account SID"
        name="accountSid"
        placeholder="Enter Account SID"
        errorLabel={errors.accountSid?.message}
      />
      <Textfield
        type="password"
        label="Enter Auth Token"
        name="authToken"
        placeholder="Enter Auth Token"
        errorLabel={errors.authToken?.message}
      />
      <PhoneNumberInput
        label="Enter From Number"
        name="from"
        placeholder="Enter From Number"
        errorLabel={errors.from?.message}
      />
    </FormCard>
  );
};
