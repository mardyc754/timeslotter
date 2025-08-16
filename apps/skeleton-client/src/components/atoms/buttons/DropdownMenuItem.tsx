import { MenuItem } from '@headlessui/react';
import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/shadcn';

interface DropdownButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  position?: 'top' | 'middle' | 'bottom';
  children?: React.ReactNode;
  icon?: LucideIcon;
  href?: string;
}

export const DropdownMenuItem = ({
  position,
  children,
  icon: Icon,
  href,
  ...props
}: DropdownButtonProps) => {
  return (
    <MenuItem>
      <button
        className={cn(
          'ui-active:text-primary cursor-pointer',
          'bg-secondary text-secondary-foreground',
          'group flex w-full items-center space-x-2 p-2 text-sm font-semibold',
          position === 'top' && 'rounded-t-md',
          position === 'bottom' && 'rounded-b-md'
        )}
        {...props}
      >
        {Icon && <Icon />}
        {children}
      </button>
    </MenuItem>
  );
};
