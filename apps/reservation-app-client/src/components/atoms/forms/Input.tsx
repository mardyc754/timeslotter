import { type InputHTMLAttributes } from 'react';

import { cn } from '@/lib/shadcn';

import { Input as ShadcnInput } from '@timeslotter/ui/components/ui/input';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  ref?: React.Ref<HTMLInputElement>;
};

export const Input = ({ className = '', ref, ...props }: InputProps) => {
  return (
    // <ShadcnInput
    <ShadcnInput
      {...props}
      className={cn(
        // 'rounded-lg bg-input outline-hidden ring-2 ring-transparent focus:ring-primary',
        className
      )}
      ref={ref}
    />
  );
};
