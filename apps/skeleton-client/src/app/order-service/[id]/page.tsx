import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { prefetchUserData } from '@/server/app-router/prefetchUserData';
import { fetchCompanyData, prefetchCompanyData } from '@/server/companyData';

import { getAllServices, getServiceById } from '@/api/services';

import { OrderServiceFormPage } from '@/components/template/OrderServiceFormPage';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Order Service | Clean and Tidy',
  description: 'Professional cleaning services'
};

const OrderServicePage = async ({
  params,
  searchParams
}: PageProps<{ id: string }, { currentStep: string }>) => {
  const { dehydratedState } = await prefetchUserData();
  // const { companyData } = await fetchCompanyData(1); // TODO: get company id from user data
  const data = await getServiceById(params.id);

  const currentStep = isFinite(parseInt(searchParams.currentStep))
    ? parseInt(searchParams.currentStep)
    : 0;

  return (
    <HydrationBoundary state={dehydratedState}>
      {/* {companyData && ( */}
      <OrderServiceFormPage
        data={data}
        currentStep={currentStep}
        // bookingRules={companyData?.bookingRules}
      />
      {/* )} */}
    </HydrationBoundary>
  );
};

export const generateStaticParams = async () => {
  const data = await getAllServices({ primaryOnly: true });

  return data.map(({ id }) => ({ id: `${id}` }));
};

export default OrderServicePage;
