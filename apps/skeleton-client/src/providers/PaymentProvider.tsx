'use client';

import { EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { createCheckoutSession, getPublishableKey } from '@/api/payment';

import type { OrderedService } from '@/schemas/api/services';

type PaymentProviderProps = {
  orderedServices: OrderedService[];
  children: React.ReactNode;
  onPaymentProcessComplete?: () => void;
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
  onPaymentProcessComplete
}: PaymentProviderProps) => {
  const promise = useMemo(() => {
    return createCheckoutSession(orderedServices, 1).then((json) => {
      return json.clientSecret;
    });
  }, []);

  return (
    <EmbeddedCheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: () => promise,
        onComplete: onPaymentProcessComplete
      }}
    >
      {children}
    </EmbeddedCheckoutProvider>
  );
};

export default PaymentProvider;
