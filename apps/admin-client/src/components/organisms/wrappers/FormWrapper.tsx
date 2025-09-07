import { type FormEventHandler } from 'react';
import {
  type FieldValues,
  FormProvider,
  type UseFormReturn
} from 'react-hook-form';

type FormWrapperProps<T extends FieldValues> = {
  onSubmit: FormEventHandler<HTMLFormElement>;
  methods: UseFormReturn<T>;
  children?: React.ReactNode;
  formId?: string;
};

export const FormWrapper = <T extends FieldValues>({
  methods,
  onSubmit,
  formId,
  children
}: FormWrapperProps<T>) => {
  return (
    <FormProvider {...methods}>
      <form id={formId} className="flex flex-col" onSubmit={onSubmit}>
        {children}
      </form>
    </FormProvider>
  );
};
