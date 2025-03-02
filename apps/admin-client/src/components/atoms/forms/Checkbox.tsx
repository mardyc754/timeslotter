import React, { type InputHTMLAttributes, forwardRef } from 'react';

import { Label } from '@/components/atoms/forms';
import { Checkbox as ShadcnCheckbox } from '@/components/ui/checkbox';

interface CheckboxProps
  extends Omit<
    InputHTMLAttributes<HTMLButtonElement>,
    'type' | 'onChange' | 'name'
  > {
  name: string;
  label?: string;
  caption: string;
  ref: React.Ref<HTMLButtonElement>;
  // onChange?: (value: boolean) => void;
}

type CheckboxWrapperProps = {
  name: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
};

const CheckboxWrapper = ({
  name,
  label,
  className = '',
  children
}: CheckboxWrapperProps) =>
  label ? (
    <div className={`flex flex-col ${className}`}>
      <Label htmlFor={name}>{label}</Label>
      {children}
    </div>
  ) : (
    <>{children}</>
  );

const Checkbox = ({
  name,
  label,
  caption,
  className = '',
  ref,
  ...props
}: CheckboxProps) => {
  const content = (
    <div className="flex items-center">
      <ShadcnCheckbox ref={ref} {...props} />
      <div className="p-1">
        <label htmlFor={name} className="text-xs">
          {caption}
        </label>
      </div>
    </div>
  );

  if (label) {
    return (
      <CheckboxWrapper name={name} label={label} className={className}>
        {content}
      </CheckboxWrapper>
    );
  }

  return content;
};

export default Checkbox;
