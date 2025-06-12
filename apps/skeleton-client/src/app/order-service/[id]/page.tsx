import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { prefetchUserData } from '@/server/app-router/prefetchUserData';
import { fetchCompanyData } from '@/server/companyData';

import { getAllServices, getServiceById } from '@/api/services';

import { OrderServiceFormPage } from '@/components/template/OrderServiceFormPage';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Order Service | Reservation App',
  description: 'Professional cleaning services'
};

const OrderServicePage = async ({
  params,
  searchParams
}: PageProps<{ id: string }, { currentStep: string }>) => {
  const { dehydratedState } = await prefetchUserData();
  const { companyData } = await fetchCompanyData(1); // TODO: get company id from user data
  const data = await getServiceById((await params).id);

  const currentStep = isFinite(parseInt((await searchParams).currentStep))
    ? parseInt(await searchParams.currentStep)
    : 0;

  return (
    <HydrationBoundary state={dehydratedState}>
      <OrderServiceFormPage
        data={data}
        currentStep={currentStep}
        withPaymentForm={companyData.hasPaymentGateway}
      />
    </HydrationBoundary>
  );
};

export const generateStaticParams = async () => {
  const data = await getAllServices({ primaryOnly: true });

  return data.map(({ id }) => ({ id: `${id}` }));
};

export default OrderServicePage;
