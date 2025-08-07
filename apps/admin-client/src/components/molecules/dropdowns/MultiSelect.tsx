'use client';

import dynamic from 'next/dynamic';
import React from 'react';

const Select = dynamic(() => import('react-select'), {
  ssr: false
});

type OptionType<T> = {
  value: T;
  label: string;
};

type MultiSelectProps<T> = {
  onChange: (value: Readonly<Array<OptionType<T>>>) => void;
  options: Array<OptionType<T>>;
  name?: string;
  defaultValue?: OptionType<T> | Array<OptionType<T>> | null;
};

export const MultiSelect = <T,>({
  onChange,
  options,
  name,
  defaultValue,
  ...rest
}: MultiSelectProps<T>) => {
  return (
    <Select
      {...rest}
      name={name}
      isMulti
      defaultValue={defaultValue}
      // react-select incorrectly types the `onChange` prop
      // there is an unknown type that should not be there,
      // @ts-expect-error
      onChange={onChange}
      options={options}
    />
  );
};
