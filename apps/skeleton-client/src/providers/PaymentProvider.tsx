'use client';

import { EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { createCheckoutSession } from '@/api/payment';

import type { OrderedService } from '@/schemas/api/services';

type PaymentProviderProps = {
  orderedServices: OrderedService[];
  children: React.ReactNode;
  onPaymentProcessComplete?: () => void;
};

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const PaymentProvider = ({
  orderedServices,
  children,
  onPaymentProcessComplete
}: PaymentProviderProps) => {
  const promise = useMemo(() => {
    return createCheckoutSession(orderedServices).then((json) => {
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
