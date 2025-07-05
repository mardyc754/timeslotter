import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { prefetchCompanyAndUserData } from '@/server/home';

import { Button } from '@/components/atoms/buttons';
import { ResultPageWrapper } from '@/components/template/ResultPageWrapper';

import type { PaymentStatus } from '@/types/enums';
import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Order Created Successfully | Reservation App',
  description: 'Professional cleaning services'
};

type SuccessPageProps = PageProps<
  unknown,
  { reservationName: string; email: string; paymentStatus: PaymentStatus }
>;

const Success = async ({ searchParams }: SuccessPageProps) => {
  const { dehydratedState } = await prefetchCompanyAndUserData();

  const { reservationName } = await searchParams;
  return (
    <HydrationBoundary state={dehydratedState}>
      <ResultPageWrapper
        heading="Reservation created successfully"
        variant="success"
        buttonData={[
          {
            name: 'Order another service',
            navigateOnClickTo: '/order-service'
          },
          { name: 'Return to Home Page', navigateOnClickTo: '/' }
        ]}
      >
        <div className="flex flex-col space-y-8">
          <p>The code of your reservation is</p>
          <div className="my-4 flex justify-center rounded-lg bg-primary p-4 text-sky-50">
            <p className="font-bold">{reservationName ?? ''}</p>
          </div>

          <div className="flex flex-col space-y-4">
            <p>
              Use this code to check the status of the reservation by clicking
              the button below.
            </p>
            <Button className="self-center" href="/check-reservation">
              Check reservation status
            </Button>
            <p>
              Payment status: {(await searchParams).paymentStatus ?? 'Not paid'}
            </p>
          </div>
          {/* The lines below may be hidden for logged in user 
      and the link to the profile page can be seen instead */}
          <div className="flex flex-col space-y-4">
            <p>
              On your email address we have sent you a confirmation email with
              the details of your reservation.
            </p>
          </div>
        </div>
      </ResultPageWrapper>
    </HydrationBoundary>
  );
};

export default Success;
