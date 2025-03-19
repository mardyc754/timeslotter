import clsx from 'clsx';
import { type InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  ref: React.Ref<HTMLInputElement>;
};

const Input = ({ className = '', ref, ...props }: InputProps) => {
  return (
    // <ShadcnInput
    <input
      {...props}
      className={clsx('rounded-lg outline-none', className)}
      ref={ref}
    />
  );
};

export default Input;
