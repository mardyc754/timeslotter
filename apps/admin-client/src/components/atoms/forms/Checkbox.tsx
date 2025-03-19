import React, { type InputHTMLAttributes } from 'react';

import { Checkbox as ShadcnCheckbox } from '@/components/ui/checkbox';

interface CheckboxProps
  extends Omit<
    InputHTMLAttributes<HTMLButtonElement>,
    'type' | 'onChange' | 'name' | 'id'
  > {
  name: string;
  label?: string;
  caption: string;
  ref?: React.Ref<HTMLButtonElement>;
  // onChange?: (value: boolean) => void;
}

const Checkbox = ({
  name,
  label,
  caption,
  className = '',
  ref,
  ...props
}: CheckboxProps) => {
  return (
    <div className={`flex flex-col gap-1.5 py-4 ${className}`}>
      {label && (
        <p className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </p>
      )}
      <div className="flex items-center gap-1">
        <ShadcnCheckbox ref={ref} {...props} id={name} />
        <label htmlFor={name} className="text-sm">
          {caption}
        </label>
      </div>
    </div>
  );
};

export default Checkbox;
