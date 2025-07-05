import type { Metadata } from 'next';

import { ResultPageWrapper } from '@/components/template/ResultPageWrapper';

import type { PageProps } from '@/types/general';

type OrderErrorPageProps = PageProps<unknown, { message: string }>;

export const metadata: Metadata = {
  title: 'Something went wrong | Reservation App',
  description: 'Professional services'
};

const OrderErrorPage = async ({ searchParams }: OrderErrorPageProps) => {
  return (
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
        {(await searchParams).message}
      </p>
    </ResultPageWrapper>
  );
};

export default OrderErrorPage;
