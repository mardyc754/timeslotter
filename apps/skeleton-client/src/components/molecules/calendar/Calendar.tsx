'use client';

import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { cn } from '@/lib/shadcn';

import type { BookingRules } from '@timeslotter/validation-schemas/api/company';
import type { Timeslot } from '@timeslotter/validation-schemas/forms/orderService';

import { useHolidays } from '@/hooks/dates/useHolidays';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import {
  Calendar as ShadcnCalendar,
  type CalendarProps as ShadcnCalendarProps
} from '@/components/shadcn/ui/calendar';

import type { ValidDate } from '@/types/forms';

import { nextDay } from '@timeslotter/date-utils';

export type CalendarProps = {
  name: string;
  errorLabel?: string;
  defaultValue?: ValidDate;
  busyDays?: Timeslot[];
  freeWeekdays: BookingRules['freeWeekdays'];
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
  ...props
}: CalendarProps) => {
  const { register, setValue, getValues } = useFormContext();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const { holidays } = useHolidays(currentMonth.getFullYear());

  useEffect(() => {
    register(name);
  }, [name, register]);

  const handleChange = (value: ValidDate) => {
    setValue(name, value);
    onChange?.(value);
  };

  const holidayDates = (holidays ?? []).map((holiday) => new Date(holiday));

  return (
    <div className={cn('flex flex-col', !errorLabel && 'mb-4')}>
      <ShadcnCalendar
        className="rounded-xl bg-secondary"
        ISOWeek
        startMonth={startMonth ?? nextDay(new Date())}
        disabled={[
          { before: startMonth ? new Date(startMonth) : nextDay(new Date()) },
          ...holidayDates,
          ...(busyDays ?? []).map((busyDay) => new Date(busyDay.startDate)),
          { dayOfWeek: freeWeekdays }
        ]}
        modifiers={{
          holidays: holidayDates
        }}
        modifiersClassNames={{ holidays: 'text-accent-foreground font-bold' }}
        onSelect={handleChange}
        selected={(getValues(name) ?? defaultValue) as Date}
        month={currentMonth}
        onMonthChange={(month) => {
          setCurrentMonth(month);
        }}
        {...props}
        mode="single"
        required
      />
      <ErrorLabel>{errorLabel}</ErrorLabel>
    </div>
  );
};
