'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const Select = dynamic(() => import('react-select'), {
  ssr: false
});

type OptionType<T> = {
  value: T;
  label: string;
};

type MultiSelectProps<T> = {
  caption: React.ReactNode;
  options: Array<OptionType<T>>;
  name: string;
};

export const MultiSelect = <T,>({
  caption,
  options,
  name
}: MultiSelectProps<T>) => {
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-1.5">
      <p>{caption}</p>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            name={name}
            options={options}
            isMulti
            // onChange={(val) => field.onChange(val)}
          />
        )}
      />
    </div>
  );
};
