'use client';

import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import type { BookingRules } from '@timeslotter/validation-schemas/api/company';
import type { Timeslot } from '@timeslotter/validation-schemas/forms/orderService';

import { useHolidays } from '@/hooks/dates/useHolidays';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';

import type { ValidDate } from '@/types/forms';

import { advanceDateByDays, nextDay } from '@timeslotter/date-utils';
import {
  Calendar as ShadcnCalendar,
  type CalendarProps as ShadcnCalendarProps
} from '@timeslotter/ui/components/ui/calendar';

export type CalendarProps = {
  name: string;
  errorLabel?: string;
  defaultValue?: ValidDate;
  busyDays?: Timeslot[];
  freeWeekdays: BookingRules['freeWeekdays'];
  maximumBookingDaysAhead?: BookingRules['maximumBookingDaysAhead'];
  onChange?: (value: ValidDate) => void;
} & Omit<ShadcnCalendarProps, 'selected' | 'onDayClick' | 'mode' | 'disabled'>;

export const Calendar = ({
  name,
  errorLabel,
  onChange,
  defaultValue,
  busyDays,
  startMonth,
  freeWeekdays,
  maximumBookingDaysAhead,
  ...props
}: CalendarProps) => {
  const { getValues, control } = useFormContext();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const { holidays } = useHolidays(currentMonth.getFullYear());

  const holidayDates = (holidays ?? []).map((holiday) => new Date(holiday));

  return (
    <div className={cn('flex flex-col', !errorLabel && 'mb-4')}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <ShadcnCalendar
            className="bg-card border-border rounded-xl shadow-lg"
            ISOWeek
            startMonth={startMonth ?? nextDay(new Date())}
            endMonth={
              maximumBookingDaysAhead
                ? advanceDateByDays(new Date(), maximumBookingDaysAhead)
                : undefined
            }
            disabled={[
              ...(maximumBookingDaysAhead
                ? [
                    {
                      after: new Date(
                        advanceDateByDays(new Date(), maximumBookingDaysAhead)
                      )
                    }
                  ]
                : []),
              {
                before: startMonth ? new Date(startMonth) : nextDay(new Date())
              },
              ...holidayDates,
              ...(busyDays ?? []).map((busyDay) => new Date(busyDay.startDate)),
              { dayOfWeek: freeWeekdays }
            ]}
            modifiers={{
              holidays: holidayDates
            }}
            modifiersClassNames={{
              holidays: 'text-accent-foreground font-bold'
            }}
            selected={(getValues(name) ?? defaultValue) as Date}
            month={currentMonth}
            onMonthChange={(month) => {
              setCurrentMonth(month);
            }}
            onSelect={(value) => {
              field.onChange(value);
              onChange?.(value);
            }}
            {...props}
            mode="single"
            required
          />
        )}
      />
      <ErrorLabel>{errorLabel}</ErrorLabel>
    </div>
  );
};
