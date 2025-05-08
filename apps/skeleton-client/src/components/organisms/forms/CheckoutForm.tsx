'use client';

import PaymentProvider from '@/providers/PaymentProvider';
import { EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useShallow } from 'zustand/react/shallow';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';
import { useOrderServiceFormSubmit } from '@/hooks/orderServiceForm/useOrderServiceFormSubmit';

import { StepButtons } from '../form-fields';

const CheckoutForm = () => {
  const { onChangeStep } = useOrderServiceFormNavigation();

  const { orderedServices } = useOrderServiceFormStore(
    useShallow((state) => ({
      orderedServices: state.orderedServices
    }))
  );

  const { onSubmit: createReservation } = useOrderServiceFormSubmit({
    resetFormOnSubmit: true
  });

  return (
    <PaymentProvider
      orderedServices={orderedServices.filter(
        (orderedService) => !!orderedService
      )}
      onPaymentProcessComplete={createReservation}
    >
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
