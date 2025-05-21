'use client';

import PaymentProvider from '@/providers/PaymentProvider';
import { EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';

import { StepButtons } from '../form-fields';

const CheckoutForm = () => {
  const { onChangeStep } = useOrderServiceFormNavigation();
  const router = useRouter();

  const { orderedServices, createdReservation } = useOrderServiceFormStore(
    useShallow((state) => ({
      orderedServices: state.orderedServices,
      createdReservation: state.createdReservation
    }))
  );

  const handleSubmit = useCallback(() => {
    useOrderServiceFormStore.persist.clearStorage();

    if (!createdReservation) {
      return;
    }

    router.push(
      `/order-service/success?reservationName=${createdReservation.name}`
    );
  }, [createdReservation, router]);

  return (
    <PaymentProvider
      reservationId={createdReservation?.id}
      orderedServices={orderedServices.filter(
        (orderedService) => !!orderedService
      )}
      onPaymentProcessComplete={handleSubmit}
    >
      <div className="py-16">
        <EmbeddedCheckout />
        {/* <PaymentElement id="payment-element" /> */}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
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
