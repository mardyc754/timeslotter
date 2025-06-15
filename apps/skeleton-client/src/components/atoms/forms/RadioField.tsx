import {
  Description as HeadlessRadioGroupDescription,
  Label as HeadlessRadioGroupLabel,
  Radio as HeadlessRadioGroupOption
} from '@headlessui/react';

import type { RadioFieldOption } from '@/types/forms';

import { CircularCheckIcon } from '../icons';

type RadioFieldProps<T extends RadioFieldOption> = {
  data: T;
};

const RadioField = <T extends RadioFieldOption>({
  data
}: RadioFieldProps<T>) => {
  return (
    <HeadlessRadioGroupOption
      key={data.name}
      typeof="button"
      value={data.value}
      className={`relative flex cursor-pointer rounded-lg px-5 py-4 shadow-md focus:outline-none ui-checked:bg-primary ui-checked:bg-opacity-75 ui-checked:text-white ui-not-checked:bg-secondary`}
    >
      {({ checked }) => (
        <>
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center">
              <div className="text-sm">
                <HeadlessRadioGroupLabel as="p">
                  {data.name}
                </HeadlessRadioGroupLabel>
                <HeadlessRadioGroupDescription as="span">
                  {data.details && <span>{data.details}</span>}
                </HeadlessRadioGroupDescription>
              </div>
            </div>
            {checked && (
              <div className="shrink-0 text-white">
                <CircularCheckIcon className="h-6 w-6" />
              </div>
            )}
          </div>
        </>
      )}
    </HeadlessRadioGroupOption>
  );
};

export default RadioField;
