import type { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { DiscountsTable } from '@/components/organisms/tables/DiscountTable';

export const metadata: Metadata = {
  title: 'Change Discount Data | Timeslotter',
  description: 'Change discount data'
};

export default function FrequencyPage() {
  return (
    <WrapperWithHeading title="Discounts">
      <DiscountsTable />
    </WrapperWithHeading>
  );
}
