'use client';

import PaymentProvider from '@/providers/PaymentProvider';
import { EmbeddedCheckout } from '@stripe/react-stripe-js';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';
import { useOrderServiceFormSubmit } from '@/hooks/orderServiceForm/useOrderServiceFormSubmit';

import { StepButtons } from '../form-fields';

interface CheckoutFormProps {
  serviceName: string;
}

const CheckoutForm = ({ serviceName }: CheckoutFormProps) => {
  const { onChangeStep } = useOrderServiceFormNavigation();

  const { onSubmit: createReservation } = useOrderServiceFormSubmit({
    resetFormOnSubmit: true
  });

  return (
    <PaymentProvider onPaymentProcessComplete={createReservation}>
      <div className="py-16">
        <EmbeddedCheckout />
        {/* <PaymentElement id="payment-element" /> */}
      </div>
      <form onSubmit={createReservation}>
        <StepButtons
          currentStep={3}
          onDecreaseStep={() => onChangeStep(2)}
          submitButtonLabel="Pay later"
        />
      </form>
    </PaymentProvider>
  );
};

export default CheckoutForm;
