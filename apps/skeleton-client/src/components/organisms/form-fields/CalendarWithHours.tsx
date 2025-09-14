import clsx from 'clsx';
import { useWatch } from 'react-hook-form';

import type { BookingRules } from '@timeslotter/validation-schemas/api/company';
import type { TimeInterval } from '@timeslotter/validation-schemas/api/services';

import { MediumTypography } from '@/components/atoms/typography/regular-text/MediumTypography';
import {
  Calendar,
  type CalendarProps
} from '@/components/molecules/calendar/Calendar';
import { HourSelection } from '@/components/molecules/form-fields/HourSelection';

import { getHourAvailabilityData } from '@/utils/serviceUtils';

import type { ValidDate } from '@/types/forms';

type CalendarWithLabelProps = {
  calendarInputName: string;
  hourInputName: string;
  label: string;
  busyHours?: TimeInterval[];
  currentDuration?: number;
  disableHourSelection?: boolean;
  direction?: 'column' | 'row';
  onChangeHour?: (value: ValidDate) => void;
  onChangeDate?: (value: ValidDate) => void;
  dateErrorLabel?: string;
  hourErrorLabel?: string;
  bookingRules: Pick<
    BookingRules,
    | 'freeWeekdays'
    | 'workingFrom'
    | 'workingTo'
    | 'availableSlotOffset'
    | 'maximumBookingDaysAhead'
  >;
} & Omit<CalendarProps, 'name' | 'freeWeekdays'>;

export const CalendarWithHours = ({
  label,
  direction = 'row',
  calendarInputName,
  hourInputName,
  onChangeDate,
  onChangeHour,
  dateErrorLabel,
  hourErrorLabel,
  busyHours = [],
  currentDuration = 0,
  disableHourSelection = false,
  bookingRules,
  ...props
}: CalendarWithLabelProps) => {
  const currentDate = useWatch({ name: calendarInputName }) as ValidDate;

  return (
    <div className="flex flex-col" aria-label="Calendar with hours selection">
      <MediumTypography className="py-1">{label}</MediumTypography>
      <div
        className={clsx(
          'flex items-center',
          'space-x-8',
          direction === 'column' && 'flex-col space-y-4'
        )}
      >
        <Calendar
          {...props}
          name={calendarInputName}
          onChange={onChangeDate}
          errorLabel={dateErrorLabel}
          defaultValue={currentDate}
          freeWeekdays={bookingRules?.freeWeekdays ?? []}
          maximumBookingDaysAhead={bookingRules?.maximumBookingDaysAhead}
        />
        {bookingRules && (
          <HourSelection
            className="w-full"
            selectedDuration={currentDuration}
            direction="row"
            hourAvailabilityData={getHourAvailabilityData(
              currentDate,
              busyHours,
              bookingRules.workingFrom,
              bookingRules.workingTo,
              bookingRules.availableSlotOffset
            )}
            name={hourInputName}
            disableSelection={!currentDate}
            disableHours={disableHourSelection}
            onChange={onChangeHour}
            errorLabel={hourErrorLabel}
          />
        )}
      </div>
    </div>
  );
};
