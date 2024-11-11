import { ConfigType } from 'dayjs';

import dayjs from '@/lib/dayjs';

export function now() {
  return dayjs(Date.now()); // for safety, it'd be better to change the date to UTC
}

export function isNewStartDateValid(
  startDate: ConfigType,
  oldStartDate: ConfigType
) {
  return (
    // dayjs(startDate).diff(now(), 'day') > 2 &&
    // dayjs(startDate).diff(now(), 'day') > 1 &&
    dayjs(startDate).diff(oldStartDate, 'day') < 7
  );
}

export function hourToISOString(hourString: ConfigType) {
  return dayjs(hourString, 'HH:mm').toISOString();
}

export function extractWeekDayFromDate(date: ConfigType) {
  return dayjs(date).day();
}

export function advanceDateByOneYear(date: ConfigType) {
  return dayjs(date).add(1, 'year').toISOString();
}

export function numberOfDaysBetween(
  endDate: ConfigType,
  startDate: ConfigType
) {
  return dayjs(endDate).diff(dayjs(startDate), 'day');
}

export function numberOfWeeksBetween(
  endDate: ConfigType,
  startDate: ConfigType
) {
  return dayjs(endDate).diff(dayjs(startDate), 'week');
}

export function numberOfMonthsBetween(
  endDate: ConfigType,
  startDate: ConfigType
) {
  return dayjs(endDate).diff(dayjs(startDate), 'month');
}

export function advanceDateByDays(date: ConfigType, days: number) {
  return dayjs(date).add(days, 'day').toDate();
}

export function advanceDateByWeeks(date: ConfigType, weeks: number) {
  return dayjs(date).add(weeks, 'week').toDate();
}

export function advanceDateByMonths(date: ConfigType, months: number) {
  return dayjs(date).add(months, 'month').toDate();
}

export function displayDateWithHours(date: ConfigType) {
  return dayjs(date).format('DD.MM.YYYY HH:mm');
}

export function advanceDateByHours(date: ConfigType, hours: number) {
  return dayjs(date).add(hours, 'hour');
}

export function advanceDateByMinutes(date: ConfigType, minutes: number) {
  return dayjs(date).add(minutes, 'm').toDate();
}

export function isTheSameDay(firstDate: ConfigType, secondDate: ConfigType) {
  return dayjs(firstDate).isSame(secondDate, 'day');
}

export function isAfter(firstDate: ConfigType, secondDate: ConfigType) {
  return dayjs(firstDate).isAfter(secondDate);
}

export function isBefore(firstDate: ConfigType, secondDate: ConfigType) {
  return dayjs(firstDate).isBefore(secondDate);
}

export function isAfterOrSame(firstDate: ConfigType, secondDate: ConfigType) {
  return (
    dayjs(firstDate).isAfter(secondDate) || dayjs(firstDate).isSame(secondDate)
  );
}

export function isBeforeOrSame(firstDate: ConfigType, secondDate: ConfigType) {
  return (
    dayjs(firstDate).isBefore(secondDate) || dayjs(firstDate).isSame(secondDate)
  );
}

export const getTime = (date: ConfigType) => dayjs(date).toDate().getTime();

export const hoursBetween = (startDate: ConfigType, endDate: ConfigType) =>
  dayjs(endDate).diff(dayjs(startDate), 'hour', true);

export const minutesBetween = (startDate: ConfigType, endDate: ConfigType) =>
  dayjs(endDate).diff(dayjs(startDate), 'minute');

export const startOfDay = (date: ConfigType) =>
  dayjs(date).startOf('day').toDate();

export const endOfDay = (date: ConfigType) => dayjs(date).endOf('day').toDate();

export const startOfWeek = (date: ConfigType) =>
  dayjs(date).startOf('week').toDate();

export const getYearFromDate = (date: ConfigType) => dayjs(date).year();

export const getWeekNumberFromDate = (date: ConfigType) => dayjs(date).week();

export const startOfMonth = (date: ConfigType) =>
  dayjs(date).startOf('month').toDate();

export const endOfMonth = (date: ConfigType) =>
  dayjs(date).endOf('month').toDate();

export const dateFromMonthAndYear = (month: number, year: number) => {
  return dayjs().year(year).month(month).toDate();
};

export const isAtLeastOneDayBetween = (start: ConfigType, end: ConfigType) => {
  return dayjs(end).diff(start, 'hours') >= 24;
};
