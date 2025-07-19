import type { Metadata } from 'next';

import { ResultPageWrapper } from '@/components/template/ResultPageWrapper';

import type { PagePropsWithSubdomain } from '@/types/general';

type OrderErrorPageProps = PagePropsWithSubdomain<unknown, { message: string }>;

export const metadata: Metadata = {
  title: 'Something went wrong | Reservation App',
  description: 'Professional services'
};

const OrderErrorPage = async ({
  params,
  searchParams
}: OrderErrorPageProps) => {
  const { subdomain } = await params;

  return (
    <ResultPageWrapper
      heading="Something went wrong..."
      variant="error"
      buttonData={[
        {
          name: 'Try Again',
          href: `s/${subdomain}/order/configure-details`
        },
        {
          name: 'Your Orders',
          href: `s/${subdomain}/user/profile`
        },
        { name: 'Return to Home Page', href: `s/${subdomain}/` }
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
