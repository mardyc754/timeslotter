import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { SummaryTypography } from '@/components/atoms/typography/labeled-text/SummaryTypography';

import type { SummaryData } from '@/types/forms';

import {
  Card,
  CardContent,
  CardHeader
} from '@timeslotter/ui/components/ui/card';

import { LabeledTypographyList } from './LabeledTypographyList';

type SummarySectionProps = {
  data: SummaryData;
  totalCost: number;
};

export const SummarySection = ({ data, totalCost }: SummarySectionProps) => {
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

        <SummaryTypography
          size="medium"
          label="Total cost"
          value={`${totalCost.toFixed(2)} PLN/visit`}
        />
      </CardContent>
    </Card>
  );
};
