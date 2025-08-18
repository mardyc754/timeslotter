import type * as CheckboxPrimitive from '@radix-ui/react-checkbox';

import { Label } from '@/components/atoms/forms/Label';

import { Checkbox as ShadcnCheckbox } from '@timeslotter/ui/components/ui/checkbox';

interface CheckboxProps
  // extends Omit<
  //   InputHTMLAttributes<HTMLButtonElement>,
  //   'type' | 'onChange' | 'name'
  // >
  extends CheckboxPrimitive.CheckboxProps {
  name: string;
  label?: string;
  caption: string;
  ref?: React.Ref<HTMLButtonElement>;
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
      {/* <Label htmlFor={name}>{label}</Label> */}
      {children}
    </div>
  ) : (
    <>{children}</>
  );

export const Checkbox = ({
  name,
  label,
  caption,
  className = '',
  ref,
  ...props
}: CheckboxProps) => {
  return (
    <CheckboxWrapper name={name} label={label} className={className}>
      <div className="flex items-center">
        <ShadcnCheckbox ref={ref} id={`checkbox-${name}`} {...props} />
        <div className="p-1">
          <label htmlFor={`checkbox-${name}`} className="text-xs">
            {caption}
          </label>
        </div>
      </div>
    </CheckboxWrapper>
  );
};
