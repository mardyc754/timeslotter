import type { Frequency } from '@timeslotter/validation-schemas/api/frequency';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { SummaryTypography } from '@/components/atoms/typography/labeled-text/SummaryTypography';
import { SummaryTypographyWithDiscount } from '@/components/atoms/typography/labeled-text/SummaryTypographyWithDiscount';

import type { SummaryData } from '@/types/forms';

import {
  Card,
  CardContent,
  CardHeader
} from '@timeslotter/ui/components/ui/card';

import { LabeledTypographyList } from './LabeledTypographyList';

type SummarySectionProps = {
  data: SummaryData;
  frequency: Frequency | null;
  totalCost: number;
  discount: number;
  discountPercentage: number;
};

export const SummarySection = ({
  data,
  frequency,
  totalCost,
  discount,
  discountPercentage
}: SummarySectionProps) => {
  return (
    // <div className="sticky top-8 rounded-lg bg-secondary p-8 shadow-md">
    <Card className="sticky top-8 rounded-lg shadow-md">
      <CardHeader className="pb-4">
        <Heading2 className="text-center">Summary</Heading2>
      </CardHeader>
      {/* <div className="flex flex-col"> */}
      <CardContent>
        <LabeledTypographyList
          data={data}
          contentDistribution="vertical"
          labelClasses="text-xs"
          valueClasses="text-base"
          name="SummarySection"
        />

        {discount > 0 ? (
          <SummaryTypographyWithDiscount
            size="medium"
            discountPercentage={discountPercentage}
            initialPriceLabel="Initial cost"
            label="Total cost"
            discountValue={`${discount.toFixed(2)} PLN`}
            originalValue={`${totalCost.toFixed(2)} PLN`}
            value={`${(totalCost - discount).toFixed(2)} PLN/visit`}
          />
        ) : (
          <SummaryTypography
            size="medium"
            label="Total cost"
            value={`${totalCost.toFixed(2)} PLN${frequency?.reoccurrenceType ? '/visit' : ''}`}
          />
        )}
      </CardContent>
    </Card>
  );
};
