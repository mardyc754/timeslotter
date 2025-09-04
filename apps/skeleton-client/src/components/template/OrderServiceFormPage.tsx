'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { use, useMemo } from 'react';

import { EMPTY_DATA_PLACEHOLDER } from '@/constants/primitives';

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
import { Card, CardContent, CardHeader } from '../shadcn/ui/card';

type OrderServiceFormPageProps = {
  currentStep: number;
  data: Service;
};

function getCurrentStepComponent(
  index: number,
  data: Service,
  extraData: {
    withPaymentForm?: boolean;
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
          />
        )
      };
      break;
    case 3:
      componentData = extraData?.withPaymentForm
        ? {
            heading: 'Payment',
            stepColorClasses: ['bg-secondary/50', 'bg-secondary', 'bg-primary'],
            stepComponent: () => <OrderServiceCheckoutForm />
          }
        : {
            heading: 'Summary',
            stepColorClasses: ['bg-secondary/50', 'bg-secondary', 'bg-primary'],
            stepComponent: () => <SummaryForm service={data} />
          };
      break;
    case 1:
    default:
      componentData = {
        heading: 'Configure details',
        stepColorClasses: ['bg-primary', 'bg-secondary', 'bg-secondary'],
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
  data
}: OrderServiceFormPageProps) => {
  const { companyData } = use(CompanyContext);

  const requireAddress = companyData?.bookingRules?.addressRequired ?? false;
  const companyAddress = companyData?.companyAddress ?? null;
  const withPaymentForm = companyData?.hasPaymentGateway ?? false;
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
        withPaymentForm
      }),
    [currentStep, data]
  );

  const {
    totalCost,
    summaryData,
    discount,
    discountPercentage,
    frequencyDisplayData
  } = useSummaryData(data);

  return (
    <div className="flex flex-col px-8 py-16 md:px-16">
      <MultiStepFormIndicator stepIndicatorData={stepIndicatorData} />
      <div className="flex flex-col justify-evenly py-16 md:gap-12 lg:flex-row">
        <Card className="flex flex-1 flex-col py-4 md:px-8">
          <CardHeader>
            <Heading1>{heading}</Heading1>
          </CardHeader>
          <CardContent>{serviceIdChecked && <StepComponent />}</CardContent>
        </Card>
        {(currentStep < 3 || (currentStep === 3 && withPaymentForm)) && (
          <div className="md:min-w-[24rem]">
            <SummarySection
              frequency={frequencyDisplayData}
              data={summaryData}
              totalCost={totalCost}
              discount={discount}
              discountPercentage={discountPercentage}
            />
          </div>
        )}
      </div>
    </div>
  );
};
