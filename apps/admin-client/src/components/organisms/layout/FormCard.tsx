import { FormEventHandler } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';

import { Button } from '@/components/atoms/buttons';

import { FormWrapper } from '../wrappers/FormWrapper';
import { CardWrapper, CardWrapperProps } from './CardWrapper';

type FormCardProps<T extends FieldValues> = {
  onSubmit: FormEventHandler<HTMLFormElement>;
  methods: UseFormReturn<T>;
  submitButtonLabel?: string;
} & Omit<CardWrapperProps, 'footerContent'>;

export const FormCard = <T extends FieldValues>({
  cardTitle,
  cardWrapperClassName,
  cardContentClassName,
  footerClassName,
  methods,
  onSubmit,
  submitButtonLabel = 'Save',
  children
}: FormCardProps<T>) => {
  return (
    <FormWrapper methods={methods} onSubmit={onSubmit}>
      <CardWrapper
        cardTitle={cardTitle}
        cardWrapperClassName={cardWrapperClassName}
        cardContentClassName={cardContentClassName}
        footerClassName={footerClassName}
        footerContent={<Button type="submit">{submitButtonLabel}</Button>}
      >
        {children}
      </CardWrapper>
    </FormWrapper>
  );
};
