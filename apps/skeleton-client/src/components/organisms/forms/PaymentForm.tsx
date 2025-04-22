'use client';

import { useOrderServiceFormNavigation } from '@/hooks/orderServiceForm/useOrderServiceFormNavigation';

import { StepButtons } from '../form-fields';

interface SummaryFormProps {
  serviceName: string;
}

const SummaryForm = ({ serviceName }: SummaryFormProps) => {
  const { onChangeStep } = useOrderServiceFormNavigation();

  return (
    <form
      className="pt-16"
      onSubmit={() => {
        // TODO
      }}
    >
      <div className="flex flex-col">Payment form</div>
      <StepButtons currentStep={3} onDecreaseStep={() => onChangeStep(2)} />
    </form>
  );
};

export default SummaryForm;
