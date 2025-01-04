import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { LucideIcon } from 'lucide-react';

import type { NumericInputProps } from './NumericInput';

type NumericControlProps = {
  icon: LucideIcon;
  onClick: VoidFunction;
  variant?: NumericInputProps['variant'];
  disabled?: boolean;
};

const NumericInputControl = ({
  icon: Icon,
  onClick,
  variant = 'outlined',
  disabled = false
}: NumericControlProps) => {
  return (
    <button
      // className={`flex cursor-pointer items-center `}
      className={`flex cursor-pointer items-center${
        variant === 'outlined' ? 'p-4' : 'rounded-full bg-cyan-500 p-3'
      }`}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
    >
      {/* <FontAwesomeIcon
        icon={icon}
        className={variant === 'outlined' ? 'h-4 w-4' : 'h-3 w-3 text-white'}
      /> */}
      <Icon
        // size={variant === 'outlined' ? 16 : 12}
        className={variant === 'outlined' ? 'h-4 w-4' : 'h-3 w-3 text-white'}
        // className={variant === 'outlined' ? 'text-white' : 'text-cyan-500'}
      />
    </button>
  );
};

export default NumericInputControl;
