import {
  Input as ShadcnInput,
  type InputProps as ShadcnInputProps
} from '@timeslotter/ui/components/ui/input';

import { cn } from '@/lib/shadcn';

export const Input = ({ className = '', ...props }: ShadcnInputProps) => {
  return (
    <ShadcnInput
      {...props}
      className={cn('rounded-lg outline-hidden', className)}
    />
  );
};
