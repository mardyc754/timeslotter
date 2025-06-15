'use client';

import { type InputHTMLAttributes, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import type { SetRequired } from 'type-fest';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms';
import { Label } from '@/components/ui/label';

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

const PhoneNumberInput = ({
  name,
  label,
  wrapperProps = '',
  errorLabel,
  defaultValue,
  onChange,
  className,
  ...props
}: TextfieldProps) => {
  const { register, setValue } = useFormContext();

  useEffect(() => {
    if (defaultValue) {
      setValue(name, defaultValue);
      onChange?.(defaultValue);
    }
  }, [defaultValue, name, setValue]);

  return (
    <div
      className={cn(
        'flex flex-col gap-1.5',
        !errorLabel && 'pb-4',
        wrapperProps
      )}
    >
      <Label htmlFor={name}>{label}</Label>

      <PhoneInput
        defaultCountry="pl"
        placeholder={label}
        inputProps={{
          ...register(name),
          className: cn(
            'rounded-r-lg p-2 focus:outline-none w-full',
            className
          ),
          ...props
        }}
        onChange={(newValue) => {
          setValue(name, newValue);
          onChange?.(newValue);
        }}
        className={cn(
          'rounded-lg border-2 border-muted shadow-sm',
          className,
          errorLabel && 'border-red-500'
        )}
        countrySelectorStyleProps={{
          className: 'bg-white pl-2 rounded-l-lg',
          buttonClassName: '!border-none'
        }}
      />
      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};

export default PhoneNumberInput;
