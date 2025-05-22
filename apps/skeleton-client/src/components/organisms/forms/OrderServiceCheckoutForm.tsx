'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';

import { StepButtons } from '../form-fields';
import CheckoutForm from './CheckoutForm';

const OrderServiceCheckoutForm = () => {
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
    <>
      <div className="py-16">
        {createdReservation && (
          <CheckoutForm
            reservationId={createdReservation.id}
            services={orderedServices.filter(
              (orderedService) => !!orderedService
            )}
            onPaymentProcessComplete={handleSubmit}
          />
        )}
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
    </>
  );
};

export default OrderServiceCheckoutForm;
