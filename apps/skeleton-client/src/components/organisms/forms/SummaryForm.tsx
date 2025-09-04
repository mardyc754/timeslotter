'use client';

import type { Service } from '@timeslotter/validation-schemas/api/services';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';
import { useOrderServiceFormSubmit } from '@/hooks/orderServiceForm/useOrderServiceFormSubmit';
import { useSummaryData } from '@/hooks/useSummaryData';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { SummaryTypography } from '@/components/atoms/typography/labeled-text/SummaryTypography';
import { SummaryTypographyWithDiscount } from '@/components/atoms/typography/labeled-text/SummaryTypographyWithDiscount';
import { AddressDataField } from '@/components/organisms/layout/AddressDataField';
import { LabeledTypographyList } from '@/components/organisms/layout/LabeledTypographyList';

import { StepButtons } from '../form-fields/StepButtons';

interface SummaryFormProps {
  service: Service;
}

export const SummaryForm = ({ service }: SummaryFormProps) => {
  const { onChangeStep } = useOrderServiceFormNavigation();
  const { onSubmit } = useOrderServiceFormSubmit({
    redirectOnSubmit: true,
    resetFormOnSubmit: true
  });

  const {
    summaryData,
    addressData,
    totalCost,
    contactDetails,
    extraInfo,
    extraRequirements,
    discount,
    discountPercentage
  } = useSummaryData(service);

  return (
    <form className="pt-16" onSubmit={onSubmit}>
      <div className="flex flex-col">
        <div className="flex flex-col pb-6">
          <LabeledTypographyList
            data={summaryData}
            contentDistribution="stretch"
            labelClasses="text-lg"
            valueClasses="text-2xl"
            name="SummarySection"
          />
        </div>
        {extraRequirements.length > 0 && (
          <div className="flex flex-col gap-4 border-t-2 py-6">
            <p className="text-2xl font-semibold">Selected additionally:</p>
            <div className="flex flex-col gap-2">
              {extraRequirements.map((requirement) => (
                <p key={requirement.id} className="text-accent-foreground">
                  {`${requirement.name}${requirement.price ? ` + ${requirement.price.toFixed(2)} PLN` : ''}`}{' '}
                  <br />
                </p>
              ))}
            </div>
          </div>
        )}
        {discount > 0 ? (
          <SummaryTypographyWithDiscount
            size="large"
            label="Total cost"
            initialPriceLabel="Initial cost"
            discountPercentage={discountPercentage}
            discountValue={`${discount.toFixed(2)} PLN`}
            originalValue={`${totalCost.toFixed(2)} PLN`}
            value={`${(totalCost - discount).toFixed(2)} PLN/visit`}
          />
        ) : (
          <SummaryTypography
            size="large"
            label="Total costs"
            value={`${totalCost.toFixed(2)} PLN/visit`}
          />
        )}
      </div>
      <div className="py-8">
        <Heading2>{`Contact ${addressData ? ' and address ' : ' '}data`}</Heading2>
        <div className="pt-8">
          <p>
            {contactDetails.firstName} {contactDetails.lastName}
          </p>
          {addressData && (
            <>
              <AddressDataField data={addressData} />
              <br />
            </>
          )}
          <p>Phone: {contactDetails.phone}</p>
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
