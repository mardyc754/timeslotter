'use client';

import { useMemo } from 'react';

import {
  configureDetailsIndicatorData,
  contactDetailsIndicatorData,
  paymentIndicatorData,
  summaryIndicatorData
} from '@/constants/orderServiceForm';
import { EMPTY_DATA_PLACEHOLDER } from '@/constants/primitives';

import type { Service } from '@/schemas/api/services';

import { useOrderServicePageLoading } from '@/hooks/orderServiceForm/useOrderServicePageLoading';
import { useSummaryData } from '@/hooks/useSummaryData';

import { Heading1 } from '@/components/atoms/typography/headings';
import { MultiStepFormIndicator } from '@/components/molecules';
import { SummarySection } from '@/components/organisms/layout';

import {
  CheckoutForm,
  CleaningDetailsForm,
  ContactDetailsForm,
  SummaryForm
} from '../organisms/forms';

type OrderCleaningFormPageProps = {
  currentStep: number;
  data: Service;
  // bookingRules: Company['bookingRules'];
};

function getCurrentStepComponent(index: number, data: Service) {
  let componentData;

  switch (index) {
    case 2:
      componentData = {
        heading: 'Contact details',
        stepIndicatorData: contactDetailsIndicatorData,
        stepComponent: () => <ContactDetailsForm />
      };
      break;
    case 3:
      componentData = {
        heading: 'Payment',
        stepIndicatorData: paymentIndicatorData,
        stepComponent: () => <CheckoutForm serviceName={data?.name ?? ''} />
      };
      break;
    case 4:
      componentData = {
        heading: 'Summary',
        stepIndicatorData: summaryIndicatorData,
        stepComponent: () => <SummaryForm serviceName={data?.name ?? ''} />
      };
      break;
    case 1:
    default:
      componentData = {
        heading: 'Configure details',
        stepIndicatorData: configureDetailsIndicatorData,
        stepComponent: () =>
          data ? <CleaningDetailsForm data={data} /> : <></>
      };
  }

  return componentData;
}

export const OrderServiceFormPage = ({
  currentStep,
  data
}: OrderCleaningFormPageProps) => {
  const { serviceIdChecked } = useOrderServicePageLoading({
    data,
    currentStep
  });

  const {
    heading,
    stepIndicatorData,
    stepComponent: StepComponent
  } = useMemo(
    () => getCurrentStepComponent(currentStep, data),
    [currentStep, data]
  );

  const { totalCost, summaryData } = useSummaryData(
    data?.name ?? EMPTY_DATA_PLACEHOLDER
  );

  return (
    <div className="flex flex-col px-8 py-16 md:px-16">
      <MultiStepFormIndicator stepIndicatorData={stepIndicatorData} />
      <div className="flex flex-col justify-evenly lg:flex-row">
        <div className={`flex flex-1 flex-col py-16 md:px-16`}>
          <Heading1>{heading}</Heading1>
          {serviceIdChecked && <StepComponent />}
        </div>
        {currentStep < 4 && (
          <div className="py-16 md:min-w-[24rem]">
            <SummarySection data={summaryData} totalCost={totalCost} />
          </div>
        )}
      </div>
    </div>
  );
};
