import { HydrationBoundary } from '@tanstack/react-query';
import Link from 'next/link';

import { prefetchUserData } from '@/server/app-router/prefetchUserData';

import { getAllServices } from '@/api/services';

import type { Service } from '@/schemas/api/services';

import { Heading1 } from '@/components/atoms/typography/headings';

const OrderServicePage = async () => {
  const { dehydratedState } = await prefetchUserData();
  let data: Service[] = [];
  try {
    data = await getAllServices({ primaryOnly: true });
  } catch (error) {
    data = [];
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="p-16">
        <Heading1>Select service</Heading1>

        <div className="grid gap-x-8 sm:grid-cols-2 md:grid-cols-3">
          {/* <div> */}
          {data.map((service) => (
            <Link
              href={`/order-service/${service.id}`}
              key={`OrderService-${service.id}`}
            >
              <div className="my-8 flex items-center justify-between gap-16 rounded-xl bg-secondary p-8 shadow-md">
                <p className="font-emphasize text-xl">{service.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </HydrationBoundary>
  );
};

export default OrderServicePage;
