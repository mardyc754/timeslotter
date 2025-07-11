'use client';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';
import { useOrderServiceFormSubmit } from '@/hooks/orderServiceForm/useOrderServiceFormSubmit';
import { useSummaryData } from '@/hooks/useSummaryData';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { SummaryTypography } from '@/components/atoms/typography/labeled-text/SummaryTypography';
import { AddressDataField } from '@/components/organisms/layout/AddressDataField';
import { LabeledTypographyList } from '@/components/organisms/layout/LabeledTypographyList';

import { StepButtons } from '../form-fields/StepButtons';

interface SummaryFormProps {
  serviceName: string;
}

export const SummaryForm = ({ serviceName }: SummaryFormProps) => {
  const { onChangeStep } = useOrderServiceFormNavigation();
  const { onSubmit } = useOrderServiceFormSubmit({
    redirectOnSubmit: true,
    resetFormOnSubmit: true
  });

  const { summaryData, totalCost, contactDetails, extraInfo } =
    useSummaryData(serviceName);

  return (
    <form className="pt-16" onSubmit={onSubmit}>
      <div className="flex flex-col">
        <LabeledTypographyList
          data={summaryData}
          contentDistribution="stretch"
          labelClasses="text-lg"
          valueClasses="text-2xl"
          name="SummarySection"
        />
        <SummaryTypography
          size="large"
          label="Total costs"
          value={`${totalCost.toFixed(2)} PLN/visit`}
        />
      </div>
      <div className="py-8">
        <Heading2>Address data</Heading2>
        <div className="pt-8">
          <AddressDataField data={contactDetails} />
        </div>
      </div>
      {extraInfo && (
        <div className="py-8">
          <Heading2>Extra info</Heading2>
          <div className="pt-8">
            <p>{extraInfo}</p>
          </div>
        </div>
      )}
      <StepButtons currentStep={3} onDecreaseStep={() => onChangeStep(2)} />
    </form>
  );
};
