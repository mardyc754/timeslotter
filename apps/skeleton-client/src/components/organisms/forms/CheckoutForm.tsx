'use client';

import PaymentProvider from '@/providers/PaymentProvider';
import { EmbeddedCheckout } from '@stripe/react-stripe-js';

import type { Reservation } from '@/schemas/api/reservation';
import type { OrderedService } from '@/schemas/api/services';

type CheckoutFormProps = {
  // TODO: change for visit id or use multiple visit ids
  reservationId: Reservation['id'];
  services: OrderedService[];
  onPaymentProcessComplete?: VoidFunction;
};

const CheckoutForm = ({
  reservationId,
  services,
  onPaymentProcessComplete
}: CheckoutFormProps) => {
  return (
    <PaymentProvider
      reservationId={reservationId}
      orderedServices={services}
      onPaymentProcessComplete={onPaymentProcessComplete}
    >
      <EmbeddedCheckout />
    </PaymentProvider>
  );
};

export default CheckoutForm;
