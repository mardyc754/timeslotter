import { type VariantProps, cva } from 'class-variance-authority';
import { Circle, CircleCheck } from 'lucide-react';

import { cn } from '@/lib/shadcn';

const statusIndicatorVariants = cva('h-6 w-6', {
  variants: {
    status: {
      todo: 'text-yellow-500',
      done: 'text-green-500',
      unknown: 'text-gray-500'
    }
  },
  defaultVariants: {
    status: 'unknown'
  }
});

const statusIndicatorIcon = {
  todo: Circle,
  done: CircleCheck,
  unknown: Circle
};

type TodoStatusIndicatorProps = VariantProps<typeof statusIndicatorVariants>;

export const TodoStatusIndicator = ({ status }: TodoStatusIndicatorProps) => {
  const Icon = statusIndicatorIcon[status ?? 'unknown'];

  return <Icon className={cn(statusIndicatorVariants({ status }))} />;
};
