'use client';

import {
  RadioGroup as HeadlessRadioGroup,
  Label as HeadlessRadioGroupLabel
} from '@headlessui/react';
import { Controller, useFormContext } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { RadioField } from '@/components/atoms/forms/RadioField';

import type { RadioFieldOption } from '@/types/forms';

type RadioGroupProps<T extends RadioFieldOption> = {
  name: string;
  label: string;
  optionList: T[];
  errorLabel?: string;
  onChange?: (value: T['value'], availableOptions: T[]) => void;
};

export const RadioGroup = <T extends RadioFieldOption>({
  name,
  label,
  optionList,
  errorLabel,
  onChange
}: RadioGroupProps<T>) => {
  const { control } = useFormContext();

  return (
    <div className={cn(!errorLabel && 'mb-4')}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <HeadlessRadioGroup
            defaultValue={field.value as number}
            onChange={(value: T['value']) => {
              field.onChange(value);
              onChange?.(value, optionList);
            }}
          >
            <HeadlessRadioGroupLabel className="py-1">
              {label}
            </HeadlessRadioGroupLabel>
            <div className="space-y-2 py-2">
              {optionList.map((field) => (
                <RadioField key={field.name} data={field} />
              ))}
            </div>
          </HeadlessRadioGroup>
        )}
      />

      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};
