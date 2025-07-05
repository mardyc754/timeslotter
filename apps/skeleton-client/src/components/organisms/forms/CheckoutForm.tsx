'use client';

import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { createCheckoutSession, getPublishableKey } from '@/api/payment';

import type { CreatedVisit } from '@/schemas/api/reservation';

type CheckoutFormProps = {
  visits: CreatedVisit[];
  onPaymentProcessComplete?: VoidFunction;
};

const stripePromise = (async function handleStripeLoading() {
  return getPublishableKey({
    // this is not ssr exactly, but it helps to mark
    // the request that cannot be proxied
    'x-is-ssr': 'true',
    'x-ssr-origin': window.location.host
  })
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
    return createCheckoutSession(visits).then((json) => {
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
