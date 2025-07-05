import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { getCurrentCompanySsr } from '@/server/company';
import { fetchUserData } from '@/server/home';

import { getAllServices, getServiceById } from '@/api/services';

import type { Company } from '@/schemas/api/company';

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
  const { dehydratedState } = await fetchUserData();

  const data = await getServiceById((await params).id);

  const currentStep = isFinite(parseInt((await searchParams).currentStep))
    ? parseInt((await searchParams).currentStep)
    : 0;

  let companyData: Company | null = null;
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
      />
    </HydrationBoundary>
  );
};

export const generateStaticParams = async () => {
  const data = await getAllServices({ primaryOnly: true });

  return data.map(({ id }) => ({ id: `${id}` }));
};

export default OrderServicePage;
