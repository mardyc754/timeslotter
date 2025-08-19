import { Label } from '@timeslotter/ui/components/ui/label';
import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Select as ShadcnSelect
} from '@timeslotter/ui/components/ui/select';
import { Controller, useFormContext } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';

type SelectProps = {
  caption: string;
  name: string;
  errorLabel?: string;
  values: {
    name: string;
    value: string;
  }[];
};

export const Select = ({ values, name, caption, errorLabel }: SelectProps) => {
  const { control } = useFormContext();

  return (
    <div className={cn('flex flex-col gap-1.5', !errorLabel && 'pb-4')}>
      <Label>{caption}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <ShadcnSelect
            {...field}
            defaultValue={values[0]?.value ?? field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={values[0]?.name ?? ''} />
            </SelectTrigger>
            <SelectContent
              position="popper"
              // className="min-w-[var(--radix-select-trigger-width)]"
            >
              {values.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </ShadcnSelect>
        )}
      />
      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};
