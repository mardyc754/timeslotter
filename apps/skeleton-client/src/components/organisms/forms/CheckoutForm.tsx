'use client';

import PaymentProvider from '@/providers/PaymentProvider';
import { EmbeddedCheckout, PaymentElement } from '@stripe/react-stripe-js';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';

import { StepButtons } from '../form-fields';

interface CheckoutFormProps {
  serviceName: string;
}

const CheckoutForm = ({ serviceName }: CheckoutFormProps) => {
  const { onChangeStep } = useOrderServiceFormNavigation();

  return (
    <PaymentProvider>
      <div className="py-16">
        <EmbeddedCheckout />
        {/* <PaymentElement id="payment-element" /> */}
      </div>
      <StepButtons currentStep={3} onDecreaseStep={() => onChangeStep(2)} />
    </PaymentProvider>
  );
};

export default CheckoutForm;
