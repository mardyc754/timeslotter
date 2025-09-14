'use client';

import { type InputHTMLAttributes } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import type { SetRequired } from 'type-fest';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { Label } from '@/components/atoms/forms/Label';

type TextfieldProps = {
  label: string;
  wrapperProps?: string;
  errorLabel?: string;
  onChange?: (value: string) => void;
  defaultValue?: string;
} & SetRequired<
  Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'value' | 'children'
  >,
  'name'
>;

export const PhoneNumberInput = ({
  name,
  label,
  wrapperProps = '',
  errorLabel,
  defaultValue,
  onChange,
  className,
  ...props
}: TextfieldProps) => {
  const { control } = useFormContext();

  return (
    <div className={cn('flex flex-col', !errorLabel && 'pb-4', wrapperProps)}>
      <Label htmlFor={`phone-input-${name}`}>{label}</Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <PhoneInput
            {...field}
            defaultCountry="pl"
            placeholder={label}
            inputProps={{
              className: cn(
                'flex h-10 w-full border-none bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                className
              ),
              id: `phone-input-${name}`,
              ...props
            }}
            className={cn(
              // 'rounded-y-md flex h-10 w-full rounded-r-md border-y border-r border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
              // 'rounded-lg border-2 border-muted shadow-sm',
              className,
              'rounded-y-md border-input rounded-r-md border-2 border-y border-r shadow-sm',
              errorLabel && 'border-destructive'
            )}
            countrySelectorStyleProps={{
              // className:
              //   'border border-input bg-background pl-2 rounded-l-lg placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
              buttonClassName: 'border-none! bg-background',
              flagClassName: 'bg-background',
              buttonContentWrapperClassName: 'bg-background',
              className: 'bg-background  pl-2'
            }}
            onChange={(value) => {
              field.onChange(value);
              onChange?.(value);
            }}
          />
        )}
      />
      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};
