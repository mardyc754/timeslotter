'use client';

import { Controller, useFormContext, useWatch } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { HourTile } from '@/components/atoms/forms/HourTile';

import type { ValidDate } from '@/types/forms';
import type { HourAvailability } from '@/types/service';

import { isAfterOrSame, minutesBetween } from '@timeslotter/date-utils';

type HourSelectionProps = {
  name: string;
  className?: string;
  direction?: 'row' | 'column';
  disableSelection: boolean;
  disableHours?: boolean;
  errorLabel?: string;
  onChange?: (value: ValidDate) => void;
  hourAvailabilityData: HourAvailability[];
  selectedDuration?: number;
};

export const HourSelection = ({
  name,
  className = '',
  direction = 'column',
  disableSelection,
  disableHours = false,
  errorLabel,
  hourAvailabilityData,
  selectedDuration = 0,
  onChange
}: HourSelectionProps) => {
  const { control } = useFormContext();

  const currentValue = useWatch({ name }) as Date;

  return (
    <div className={cn(!errorLabel && 'mb-4', className)}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          return (
            <div
              className={cn(
                'grid',
                direction === 'column'
                  ? 'grid-flow-col grid-cols-2 grid-rows-6'
                  : 'grid-cols-5 grid-rows-2',
                'gap-1'
              )}
            >
              {hourAvailabilityData.map(({ hour, available }) => {
                return (
                  <HourTile
                    key={`HourTile-${hour}`}
                    value={hour}
                    available={available && !disableHours}
                    disabled={disableSelection}
                    selected={minutesBetween(currentValue, hour) === 0}
                    included={
                      minutesBetween(currentValue, hour) <= selectedDuration &&
                      isAfterOrSame(hour, currentValue)
                    }
                    onSelect={(stringifiedHourDate) => {
                      const hourDate = new Date(stringifiedHourDate);
                      field.onChange(hourDate);
                      onChange?.(hourDate);
                    }}
                  />
                );
              })}
            </div>
          );
        }}
      />
      <ErrorLabel>{errorLabel ?? ''}</ErrorLabel>
    </div>
  );
};
