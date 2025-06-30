import { type InputHTMLAttributes } from 'react';

import { cn } from '@/lib/shadcn';

import { Input as ShadcnInput } from '@/components/ui/input';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  ref: React.Ref<HTMLInputElement>;
};

const Input = ({ className = '', ref, ...props }: InputProps) => {
  return (
    // <ShadcnInput
    <ShadcnInput
      {...props}
      className={cn('rounded-lg outline-none', className)}
      ref={ref}
    />
  );
};

export default Input;
