'use client';

import { useMemo } from 'react';

import { EMPTY_DATA_PLACEHOLDER } from '@/constants/primitives';

import type { Address } from '@timeslotter/validation-schemas/api/address';
import type { Service } from '@timeslotter/validation-schemas/api/services';

import { useOrderServicePageLoading } from '@/hooks/orderServiceForm/useOrderServicePageLoading';
import { useSummaryData } from '@/hooks/useSummaryData';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';
import { MultiStepFormIndicator } from '@/components/molecules/MultiStepFormIndicator';
import { SummarySection } from '@/components/organisms/layout/SummarySection';

import { ContactDetailsForm } from '../organisms/forms/ContactDetailsForm';
import { OrderServiceCheckoutForm } from '../organisms/forms/OrderServiceCheckoutForm';
import { ServiceDetailsForm } from '../organisms/forms/ServiceDetailsForm';
import { SummaryForm } from '../organisms/forms/SummaryForm';

type OrderServiceFormPageProps = {
  currentStep: number;
  data: Service;
  withPaymentForm?: boolean;
  requireAddress?: boolean;
  companyAddress: Address | null;
};

function getCurrentStepComponent(
  index: number,
  data: Service,
  extraData: {
    withPaymentForm?: boolean;
    requireAddress?: boolean;
    companyAddress: Address | null;
  }
) {
  let componentData;

  switch (index) {
    case 2:
      componentData = {
        heading: 'Contact details',
        stepColorClasses: ['bg-secondary', 'bg-primary', 'bg-muted'],
        stepComponent: () => (
          <ContactDetailsForm
            createReservationOnSubmit={extraData?.withPaymentForm}
            requireAddress={extraData?.requireAddress}
          />
        )
      };
      break;
    case 3:
      componentData = extraData?.withPaymentForm
        ? {
            heading: 'Payment',
            stepColorClasses: ['bg-secondary', 'bg-muted', 'bg-primary'],
            stepComponent: () => <OrderServiceCheckoutForm />
          }
        : {
            heading: 'Summary',
            stepColorClasses: ['bg-secondary', 'bg-muted', 'bg-primary'],
            stepComponent: () => (
              <SummaryForm
                serviceName={data?.name ?? ''}
                companyAddress={extraData?.companyAddress}
              />
            )
          };
      break;
    case 1:
    default:
      componentData = {
        heading: 'Configure details',
        stepColorClasses: ['bg-primary', 'bg-muted', 'bg-muted'],
        stepComponent: () => (data ? <ServiceDetailsForm data={data} /> : <></>)
      };
  }

  const stepNames = extraData?.withPaymentForm
    ? ['Select service', 'Contact details', 'Payment']
    : ['Select service', 'Contact details', 'Summary'];

  return {
    heading: componentData.heading,
    stepComponent: componentData.stepComponent,
    stepIndicatorData: stepNames.map((name, i) => ({
      name,
      rectangleColorClass: componentData.stepColorClasses[i]!
    }))
  };
}

export const OrderServiceFormPage = ({
  currentStep,
  data,
  withPaymentForm = false,
  requireAddress = false,
  companyAddress
}: OrderServiceFormPageProps) => {
  const { serviceIdChecked } = useOrderServicePageLoading({
    data,
    currentStep,
    companyAddress,
    requireAddress
  });

  const {
    heading,
    stepIndicatorData,
    stepComponent: StepComponent
  } = useMemo(
    () =>
      getCurrentStepComponent(currentStep, data, {
        withPaymentForm,
        requireAddress,
        companyAddress
      }),
    [currentStep, data]
  );

  const { totalCost, summaryData } = useSummaryData(
    data?.name ?? EMPTY_DATA_PLACEHOLDER,
    companyAddress
  );

  return (
    <div className="flex flex-col px-8 py-16 md:px-16">
      <MultiStepFormIndicator stepIndicatorData={stepIndicatorData} />
      <div className="flex flex-col justify-evenly lg:flex-row">
        <div className="flex flex-1 flex-col py-16 md:px-16">
          <Heading1>{heading}</Heading1>
          {serviceIdChecked && <StepComponent />}
        </div>
        {(currentStep < 3 || (currentStep === 3 && withPaymentForm)) && (
          <div className="py-16 md:min-w-[24rem]">
            <SummarySection data={summaryData} totalCost={totalCost} />
          </div>
        )}
      </div>
    </div>
  );
};
