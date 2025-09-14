'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';

import { usePaymentGatewayFormReset } from '@/hooks/payment/usePaymentGatewayFormReset';
import { usePaymentGatewayFormSubmit } from '@/hooks/payment/usePaymentGatewayFormSubmit';

import { Button } from '@/components/atoms/buttons/Button';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type StripeGatewayFormProps = {
  companyData: FullCompany;
};

const PAYMENT_GATEWAY_FORM_ID = 'payment-gateway-form';

export const PaymentGatewayConfigForm = ({
  companyData
}: StripeGatewayFormProps) => {
  const { methods, onSubmit } = usePaymentGatewayFormSubmit({
    companyData
  });

  const {
    formState: { errors }
  } = methods;

  const { onReset: deletePaymentGatewayConfig } = usePaymentGatewayFormReset({
    companyData
  });

  return (
    <FormCard
      formId={PAYMENT_GATEWAY_FORM_ID}
      cardTitle="Configure Payment Gateway"
      methods={methods}
      onSubmit={onSubmit}
      additionalFooterContent={
        <Button
          variant="destructive"
          type="button"
          onClick={async () => {
            await deletePaymentGatewayConfig();
            methods.reset();
          }}
        >
          Reset
        </Button>
      }
    >
      <Textfield
        label="Stripe Publishable Key"
        name="stripePublishableKey"
        autoComplete="off"
        placeholder="Enter Stripe Publishable Key"
        errorLabel={errors.stripePublishableKey?.message}
      />
      <Textfield
        type="password"
        label="Stripe Secret Key"
        name="stripeSecretKey"
        autoComplete="off"
        placeholder="Enter Stripe Secret Key"
        errorLabel={errors.stripeSecretKey?.message}
      />
      <Textfield
        type="password"
        label="Stripe Webhook Secret"
        name="stripeWebhookSecret"
        autoComplete="off"
        placeholder="Enter Stripe Webhook Secret"
        errorLabel={errors.stripeWebhookSecret?.message}
      />
    </FormCard>
  );
};
