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
        variant === 'outlined' ? 'p-4' : 'rounded-md bg-primary p-3'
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
            : 'h-3 w-3 text-primary-foreground'
        }
      />
    </button>
  );
};
