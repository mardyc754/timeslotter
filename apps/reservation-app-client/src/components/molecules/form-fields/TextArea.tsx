'use client';

import type { TextareaHTMLAttributes } from 'react';
import { useFormContext } from 'react-hook-form';
import type { SetRequired } from 'type-fest';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { Label } from '@/components/atoms/forms/Label';

import { Textarea } from '@timeslotter/ui/components/ui/textarea';

type TextAreaProps = {
  label: string;
  className?: string;
  sublabel?: string;
  wrapperProps?: string;
  errorLabel?: string;
  onChange?: (value: string) => void;
} & Omit<
  SetRequired<TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'>,
  'onChange'
>;

export const TextArea = ({
  name,
  label,
  placeholder,
  className = '',
  wrapperProps = '',
  errorLabel,
  sublabel,
  onChange,
  ...props
}: TextAreaProps) => {
  const { register, setValue } = useFormContext();

  return (
    <div
      className={cn(
        'flex h-full flex-col',
        !errorLabel && 'pb-4',
        wrapperProps
      )}
    >
      <Label htmlFor={name}>{label}</Label>
      {sublabel && <p className="pb-2 text-xs">{sublabel}</p>}
      <Textarea
        id={name}
        placeholder={placeholder ?? label}
        className={`resize-none rounded-lg p-4 outline-hidden ${className}`}
        {...register(name)}
        onChange={(e) => {
          const newValue = e.target.value;
          setValue(name, newValue);
          onChange?.(newValue);
        }}
        {...props}
      />
      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};
