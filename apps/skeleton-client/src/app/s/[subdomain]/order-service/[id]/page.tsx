import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { getCurrentCompanySsr, getServiceByIdSsr } from '@/server/api';
import { fetchUserData } from '@/server/user';

import type { CompanyWithGateway } from '@timeslotter/validation-schemas/api/company';

import { OrderServiceFormPage } from '@/components/template/OrderServiceFormPage';

import type { PagePropsWithSubdomain } from '@/types/general';

export const metadata: Metadata = {
  title: 'Order Service | Reservation App',
  description: 'Professional services'
};

const OrderServicePage = async ({
  params,
  searchParams
}: PagePropsWithSubdomain<{ id: string }, { currentStep: string }>) => {
  const { dehydratedState } = await fetchUserData();
  const { id } = await params;

  const data = await getServiceByIdSsr(parseInt(id));

  const currentStep = isFinite(parseInt((await searchParams).currentStep))
    ? parseInt((await searchParams).currentStep)
    : 0;

  let companyData: CompanyWithGateway | null = null;
  try {
    companyData = await getCurrentCompanySsr();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    companyData = null;
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <OrderServiceFormPage
        data={data}
        currentStep={currentStep}
        withPaymentForm={!!companyData?.hasPaymentGateway}
        requireAddress={!!companyData?.bookingRules?.addressRequired}
        companyAddress={companyData?.companyAddress ?? null}
      />
    </HydrationBoundary>
  );
};

export default OrderServicePage;
