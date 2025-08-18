import {
  Description as HeadlessRadioGroupDescription,
  Label as HeadlessRadioGroupLabel,
  Radio as HeadlessRadioGroupOption
} from '@headlessui/react';
import { CheckCircle2, Circle } from 'lucide-react';

import type { RadioFieldOption } from '@/types/forms';

type RadioFieldProps<T extends RadioFieldOption> = {
  data: T;
};

export const RadioField = <T extends RadioFieldOption>({
  data
}: RadioFieldProps<T>) => {
  return (
    <HeadlessRadioGroupOption
      key={data.name}
      typeof="button"
      value={data.value}
      className={`ui-checked:bg-card ui-checked:border-primary ui-checked:bg-opacity-75 ui-checked:text-primary-foreground ui-not-checked:bg-card relative flex cursor-pointer rounded-lg border-2 px-5 py-4 shadow-md focus:outline-hidden`}
    >
      {({ checked }) => (
        <>
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center justify-center gap-2">
              <div className="text-primary shrink-0">
                {checked ? (
                  <CheckCircle2 className="h-6 w-6" />
                ) : (
                  <Circle className="h-6 w-6" />
                )}
              </div>

              <div className="flex items-center">
                <div className="text-sm">
                  <HeadlessRadioGroupLabel
                    as="p"
                    className={`ui-checked:text-primary-foreground ui-not-checked:text-secondary-foreground font-medium`}
                  >
                    {data.name}
                  </HeadlessRadioGroupLabel>
                  <HeadlessRadioGroupDescription
                    as="span"
                    className={`ui-checked:text-cyan-100 ui-not-checked:text-secondary-foreground/90 inline`}
                  >
                    {/* {data.details && <span>{data.details}</span>} */}
                    {data.details}
                  </HeadlessRadioGroupDescription>
                </div>
              </div>
            </div>
            <div>
              <HeadlessRadioGroupDescription
                as="div"
                className="text-secondary-foreground text-sm"
              >
                {data.endSlot?.()}
              </HeadlessRadioGroupDescription>
            </div>
          </div>
        </>
      )}
    </HeadlessRadioGroupOption>
  );
};
