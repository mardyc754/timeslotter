'use client';

import { type InputHTMLAttributes, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import type { SetRequired } from 'type-fest';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { Input } from '@/components/atoms/forms/Input';
import { Label } from '@/components/ui/label';

type TextfieldProps = {
  label: string;
  wrapperProps?: string;
  errorLabel?: string;
  onChange?: (value: string) => void;
  defaultValue?: string;
} & SetRequired<
  Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'>,
  'name'
>;

export const Textfield = ({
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      <Input
        id={name}
        placeholder={label}
        {...register(name)}
        onChange={(e) => {
          const newValue = e.target.value;
          setValue(name, newValue);
          onChange?.(newValue);
        }}
        className={cn(
          'border-muted border-2 p-2 shadow-xs',
          className,
          errorLabel && 'border-red-500'
        )}
        {...props}
      />
      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};
