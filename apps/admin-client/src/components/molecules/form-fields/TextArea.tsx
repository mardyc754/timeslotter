'use client';

import type { TextareaHTMLAttributes } from 'react';
import { useFormContext } from 'react-hook-form';
import type { SetRequired } from 'type-fest';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export type TextAreaProps = {
  label: string;
  className?: string;
  sublabel?: string;
  middleContent?: React.ReactNode | React.ReactNode[];
  wrapperProps?: string;
  errorLabel?: string;
  onChange?: (value: string) => void;
} & Omit<
  SetRequired<TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'>,
  'onChange'
>;

const TextArea = ({
  name,
  label,
  placeholder,
  className = '',
  wrapperProps = '',
  errorLabel,
  sublabel,
  middleContent,
  onChange,
  ...props
}: TextAreaProps) => {
  const { register, setValue } = useFormContext();

  return (
    <div
      className={cn(
        'flex h-full flex-col gap-2',
        !errorLabel && 'pb-4',
        wrapperProps
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-between">
          <Label htmlFor={name}>{label}</Label>
          {sublabel && <p className="pb-2 text-xs">{sublabel}</p>}
        </div>
        {middleContent && <div className="flex">{middleContent}</div>}
      </div>
      <Textarea
        placeholder={placeholder ?? label}
        className={cn(
          'resize-none rounded-lg border-2 border-muted p-2 shadow-sm outline-none',
          className
        )}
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

export default TextArea;
