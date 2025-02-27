import { FormEventHandler } from 'react';
import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import { Button } from '@/components/atoms/buttons';
import { Heading2 } from '@/components/atoms/typography/headings';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';

type FormCardProps<T extends FieldValues> = {
  cardTitle: string;
  cardWrapperClassName?: string;
  cardContentClassName?: string;
  footerClassName?: string;
  submitButtonLabel?: string;
  children: React.ReactNode;
  onSubmit: FormEventHandler<HTMLFormElement>;
  methods: UseFormReturn<T>;
};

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
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        <Card className={cn('space-y-1 px-4', cardWrapperClassName)}>
          <CardHeader>
            <Heading2>{cardTitle}</Heading2>
          </CardHeader>
          <CardContent className={cn('grid max-w-5xl', cardContentClassName)}>
            {children}
          </CardContent>
          <CardFooter className={cn('flex justify-end p-4', footerClassName)}>
            <Button type="submit">{submitButtonLabel}</Button>
          </CardFooter>
        </Card>
      </form>
    </FormProvider>
  );
};
