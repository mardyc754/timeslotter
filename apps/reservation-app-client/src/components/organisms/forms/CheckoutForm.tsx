'use client';

import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { createCheckoutSession, getPublishableKey } from '@/api/payment';

import type {
  CreatedReservation,
  CreatedVisit
} from '@timeslotter/validation-schemas/api/reservation';

type CheckoutFormProps = {
  visitData: CreatedVisit | null;
  stripeCouponId: CreatedReservation['stripeCouponId'];
  onPaymentProcessComplete?: VoidFunction;
};

const stripePromise = (async function handleStripeLoading() {
  // after refreshing page, Next.js will try to load stripe on the server side,
  // but we need to load it only on the client side.
  // The check below ensures that the code runs only in the browser environment.
  if (typeof window === 'undefined') {
    return null;
  }

  return clientRequestHandler()
    .handle(getPublishableKey())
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

export const CheckoutForm = ({
  stripeCouponId,
  visitData,
  onPaymentProcessComplete
}: CheckoutFormProps) => {
  const promise = useMemo(async () => {
    if (!visitData) {
      return Promise.resolve('');
    }
    return clientRequestHandler()
      .handle(createCheckoutSession(visitData, stripeCouponId))
      .then((json) => {
        return json.clientSecret ?? '';
      });
  }, [visitData]);

  return (
    <EmbeddedCheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: visitData ? () => promise : null,
        onComplete: onPaymentProcessComplete
      }}
    >
      <EmbeddedCheckout />
    </EmbeddedCheckoutProvider>
  );
};
