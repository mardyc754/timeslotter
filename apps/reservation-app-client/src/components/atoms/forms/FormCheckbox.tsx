import { type InputHTMLAttributes, useEffect } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { Checkbox } from './Checkbox';

interface CheckboxProps
  extends Omit<
    InputHTMLAttributes<HTMLButtonElement>,
    'type' | 'onChange' | 'name'
  > {
  name: string;
  label?: string;
  caption: string;
  onChange?: (value: boolean) => void;
}

export const FormCheckbox = ({ name, onChange, ...props }: CheckboxProps) => {
  const { register, setValue } = useFormContext();

  const checked = useWatch({ name }) as boolean;

  useEffect(() => {
    // to remove the 'on' value default set by radix-ui
    // TODO: improve this to remove this useEffect
    setValue(name, checked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Checkbox
      {...props}
      {...register(name)}
      defaultChecked={checked}
      onCheckedChange={(newValue: boolean) => {
        setValue(name, newValue);
        onChange?.(newValue);
      }}
    />
  );
};
