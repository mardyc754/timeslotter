import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { getServerSideUserData } from '@/server/app-router/prefetchUserData';

import { ResultPageWrapper } from '@/components/template/ResultPageWrapper';

import type { PageProps } from '@/types/general';

type OrderErrorPageProps = PageProps<unknown, { message: string }>;

export const metadata: Metadata = {
  title: 'Something went wrong | Reservation App',
  description: 'Professional cleaning services'
};

const OrderErrorPage = async ({ searchParams }: OrderErrorPageProps) => {
  const { dehydratedState } = await getServerSideUserData();

  return (
    <HydrationBoundary state={dehydratedState}>
      <ResultPageWrapper
        heading="Something went wrong..."
        variant="error"
        buttonData={[
          {
            name: 'Try Again',
            navigateOnClickTo: '/order/configure-details'
          },
          { name: 'Your Orders', navigateOnClickTo: '/user/profile' },
          { name: 'Return to Home Page', navigateOnClickTo: '/' }
        ]}
      >
        <p>Error when adding a new order service:</p>
        <p>
          <span className="font-emphasize">Error message:</span>{' '}
          {await searchParams.message}
        </p>
      </ResultPageWrapper>
    </HydrationBoundary>
  );
};

export default OrderErrorPage;
