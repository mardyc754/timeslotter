import Link from 'next/link';

import { getAllServicesSsr } from '@/server/api';

import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';

import type { PagePropsWithSubdomain } from '@/types/general';

const OrderServicePage = async ({ params }: PagePropsWithSubdomain) => {
  const { subdomain } = await params;

  let data: BasicServiceData[] = [];
  try {
    data = await getAllServicesSsr({ primaryOnly: true });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    data = [];
  }

  return (
    <div className="p-16">
      <Heading1>Select service</Heading1>
      <div className="grid gap-x-8 sm:grid-cols-2 md:grid-cols-3">
        {data.map((service) => (
          <Link
            href={`/s/${subdomain}/order-service/${service.id}`}
            key={`OrderService-${service.id}`}
          >
            <div className="my-8 flex items-center justify-between gap-16 rounded-xl bg-secondary p-8 shadow-md">
              <p className="font-emphasize text-xl">{service.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OrderServicePage;
