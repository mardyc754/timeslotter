import React from 'react';
import Select from 'react-select';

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
  // const [selectedOption, setSelectedOption] = useState<{
  //   value: string;
  //   label: string;
  // } | null>(null);

  return (
    <Select
      {...rest}
      name={name}
      isMulti
      defaultValue={defaultValue}
      onChange={onChange}
      options={options}
    />
  );
};
