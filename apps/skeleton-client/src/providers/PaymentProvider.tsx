'use client';

import {
  CheckoutProvider,
  EmbeddedCheckoutProvider
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMemo } from 'react';

import { createCheckoutSession } from '@/api/payment';

type PaymentProviderProps = {
  children: React.ReactNode;
};

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const PaymentProvider = ({ children }: PaymentProviderProps) => {
  const promise = useMemo(() => {
    return createCheckoutSession().then((json) => {
      return json.clientSecret;
    });
  }, []);

  return (
    <EmbeddedCheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: () => promise
      }}
    >
      {children}
    </EmbeddedCheckoutProvider>
  );
};

export default PaymentProvider;
