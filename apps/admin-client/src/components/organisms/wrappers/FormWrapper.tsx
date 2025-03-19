import { FormEventHandler } from 'react';
import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form';

type FormWrapperProps<T extends FieldValues> = {
  onSubmit: FormEventHandler<HTMLFormElement>;
  methods: UseFormReturn<T>;
  children?: React.ReactNode;
};

export const FormWrapper = <T extends FieldValues>({
  methods,
  onSubmit,
  children
}: FormWrapperProps<T>) => {
  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        {children}
      </form>
    </FormProvider>
  );
};
