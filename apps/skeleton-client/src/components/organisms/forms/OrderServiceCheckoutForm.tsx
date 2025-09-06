'use client';

import { useRouter } from 'next/navigation';
import { useShallow } from 'zustand/react/shallow';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';
import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { StepButtons } from '../form-fields/StepButtons';
import { CheckoutForm } from './CheckoutForm';

export const OrderServiceCheckoutForm = () => {
  const { onChangeStep } = useOrderServiceFormNavigation();
  const router = useRouter();
  const { basePath } = useSubdomainBase();

  const { createdReservation, resetOrderServiceForm } =
    useOrderServiceFormStore(
      useShallow((state) => ({
        createdReservation: state.createdReservation,
        resetOrderServiceForm: state.resetOrderServiceForm
      }))
    );

  const handleSubmit = () => {
    resetOrderServiceForm();
    // useOrderServiceFormStore.persist.clearStorage();

    if (!createdReservation) {
      return;
    }

    router.push(
      `${basePath}/order-service/success?reservationName=${createdReservation.name}`
    );
  };

  return (
    <>
      <div className="py-16">
        {createdReservation && (
          <CheckoutForm
            stripeCouponId={createdReservation.stripeCouponId}
            visitData={createdReservation.visits[0] ?? null}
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
