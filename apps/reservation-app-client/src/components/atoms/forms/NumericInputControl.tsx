import type { LucideIcon } from 'lucide-react';

import type { NumericInputProps } from './NumericInput';

type NumericControlProps = {
  icon: LucideIcon;
  onClick: VoidFunction;
  variant?: NumericInputProps['variant'];
  disabled?: boolean;
};

export const NumericInputControl = ({
  icon: Icon,
  onClick,
  variant = 'outlined',
  disabled = false
}: NumericControlProps) => {
  return (
    <button
      // className={`flex cursor-pointer items-center `}
      className={`flex cursor-pointer items-center ${
        variant === 'outlined' ? 'p-4' : 'bg-primary rounded-md p-3'
      }`}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
    >
      <Icon
        className={
          variant === 'outlined'
            ? 'full h-4 w-4'
            : 'text-primary-foreground h-3 w-3'
        }
      />
    </button>
  );
};
