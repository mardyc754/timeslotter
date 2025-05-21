'use client';

import { EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { createCheckoutSession, getPublishableKey } from '@/api/payment';

import type { Reservation } from '@/schemas/api/reservation';
import type { OrderedService } from '@/schemas/api/services';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

type PaymentProviderProps = {
  orderedServices: OrderedService[];
  reservationId?: Reservation['id'];
  children: React.ReactNode;
  onPaymentProcessComplete?: VoidFunction;
};

const stripePromise = (async function handleStripeLoading() {
  return getPublishableKey(1)
    .then(async (data) => {
      if (data.publishableKey) {
        return await loadStripe(data.publishableKey);
      }
      return null;
    })
    .catch((error) => {
      console.error('Error loading Stripe:', error);
      return null;
    });
})();

const PaymentProvider = ({
  orderedServices,
  children,
  reservationId,
  onPaymentProcessComplete
}: PaymentProviderProps) => {
  const promise = useMemo(async () => {
    if (!reservationId) {
      return Promise.resolve('');
    }
    return createCheckoutSession(orderedServices, reservationId, 1).then(
      (json) => {
        return json.clientSecret;
      }
    );
  }, [reservationId]);

  return (
    <EmbeddedCheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: reservationId ? () => promise : null,
        onComplete: onPaymentProcessComplete
      }}
    >
      {children}
    </EmbeddedCheckoutProvider>
  );
};

export default PaymentProvider;
