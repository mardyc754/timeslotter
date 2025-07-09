'use client';

import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { clientAPI } from '@/api/core/clientAPI';
import { createCheckoutSession, getPublishableKey } from '@/api/payment';

import type { CreatedVisit } from '@/schemas/api/reservation';

type CheckoutFormProps = {
  visits: CreatedVisit[];
  onPaymentProcessComplete?: VoidFunction;
};

const stripePromise = (async function handleStripeLoading() {
  // this is not ssr exactly, but it helps to mark
  // the request that cannot be proxied
  return clientAPI()
    .handleRequest(getPublishableKey())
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

const CheckoutForm = ({
  visits,
  onPaymentProcessComplete
}: CheckoutFormProps) => {
  const promise = useMemo(async () => {
    if (!visits) {
      return Promise.resolve('');
    }
    return clientAPI()
      .handleRequest(createCheckoutSession(visits))
      .then((json) => {
        return json.clientSecret ?? '';
      });
  }, [visits]);

  return (
    <EmbeddedCheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: (visits?.length ?? 0) > 0 ? () => promise : null,
        onComplete: onPaymentProcessComplete
      }}
    >
      <EmbeddedCheckout />
    </EmbeddedCheckoutProvider>
  );
};

export default CheckoutForm;
