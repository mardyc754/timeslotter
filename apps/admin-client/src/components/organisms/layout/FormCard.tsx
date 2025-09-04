import { cn } from '@timeslotter/ui/lib/shadcn';
import type { FormEventHandler } from 'react';
import type { FieldValues, UseFormReturn } from 'react-hook-form';

import { Button } from '@/components/atoms/buttons/Button';

import { FormWrapper } from '../wrappers/FormWrapper';
import { CardWrapper, type CardWrapperProps } from './CardWrapper';

type FormCardProps<T extends FieldValues> = {
  onSubmit: FormEventHandler<HTMLFormElement>;
  methods: UseFormReturn<T>;
  submitButtonLabel?: string;
  additionalFooterContent?: React.ReactNode;
  formId?: string;
} & Omit<CardWrapperProps, 'footerContent'>;

export const FormCard = <T extends FieldValues>({
  cardTitle,
  cardWrapperClassName,
  cardContentClassName,
  footerClassName,
  methods,
  onSubmit,
  formId,
  submitButtonLabel = 'Save',
  additionalFooterContent,
  children
}: FormCardProps<T>) => {
  return (
    <CardWrapper
      cardTitle={cardTitle}
      contentWrapper={({ children }) => (
        <FormWrapper methods={methods} onSubmit={onSubmit} formId={formId}>
          {children}
        </FormWrapper>
      )}
      cardWrapperClassName={cardWrapperClassName}
      cardContentClassName={cn(
        'grid-cols-1 lg:grid-cols-2 lg:gap-8 gap-4',
        cardContentClassName
      )}
      footerClassName={footerClassName}
      footerContent={
        <>
          <Button type="submit" form={formId}>
            {submitButtonLabel}
          </Button>
          {additionalFooterContent}
        </>
      }
    >
      {children}
    </CardWrapper>
  );
};
