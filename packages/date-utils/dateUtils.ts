import { ConfigType, ManipulateType } from "dayjs";

import dayjs from "./dayjs";
import { Frequency } from "./enums";
import { frequencyToDescriptionMap, frequencyToPrefixMap } from "./constants";

export function now() {
  return dayjs(Date.now()); // for safety, it'd be better to change the date to UTC
}

export function isNewStartDateValid(
  startDate: ConfigType,
  oldStartDate: ConfigType,
) {
  return (
    // dayjs(startDate).diff(now(), 'day') > 2 &&
    // dayjs(startDate).diff(now(), 'day') > 1 &&
    dayjs(startDate).diff(oldStartDate, "day") < 7
  );
}

export function hourToISOString(hourString: ConfigType) {
  return dayjs(hourString, "HH:mm").toISOString();
}

export function extractWeekDayFromDate(date: ConfigType) {
  return dayjs(date).day();
}

export function advanceDateByOneYear(date: ConfigType) {
  return dayjs(date).add(1, "year").toISOString();
}

export function numberOfDaysBetween(
  endDate: ConfigType,
  startDate: ConfigType,
) {
  return dayjs(endDate).diff(dayjs(startDate), "day");
}

export function numberOfBetween(
  endDate: ConfigType,
  startDate: ConfigType,
  unit: "DAY" | "WEEK" | "MONTH",
) {
  return dayjs(endDate).diff(
    dayjs(startDate),
    unit.toLowerCase() as ManipulateType,
  );
}

export function numberOfWeeksBetween(
  endDate: ConfigType,
  startDate: ConfigType,
) {
  return dayjs(endDate).diff(dayjs(startDate), "week");
}

export function numberOfMonthsBetween(
  endDate: ConfigType,
  startDate: ConfigType,
) {
  return dayjs(endDate).diff(dayjs(startDate), "month");
}

export function advanceDateBy(
  date: ConfigType,
  n: number,
  unit: "DAY" | "WEEK" | "MONTH",
) {
  return dayjs(date)
    .add(n, unit.toLowerCase() as ManipulateType)
    .toDate();
}

export function advanceDateByDays(date: ConfigType, days: number) {
  return dayjs(date).add(days, "day").toDate();
}

export function advanceDateByWeeks(date: ConfigType, weeks: number) {
  return dayjs(date).add(weeks, "week").toDate();
}

export function advanceDateByMonths(date: ConfigType, months: number) {
  return dayjs(date).add(months, "month").toDate();
}

export function displayDateWithHours(date: ConfigType) {
  return dayjs(date).format("DD.MM.YYYY HH:mm");
}

export function advanceDateByHours(date: ConfigType, hours: number) {
  return dayjs(date).add(hours, "hour");
}

export function advanceDateByMinutes(date: ConfigType, minutes: number) {
  return dayjs(date).add(minutes, "m").toDate();
}

export const getWeekNumberFromDate = (date: ConfigType) => dayjs(date).week();

export const startOfMonth = (date: ConfigType) =>
  dayjs(date).startOf("month").toDate();

export const endOfMonth = (date: ConfigType) =>
  dayjs(date).endOf("month").toDate();

export const dateFromMonthAndYear = (month: number, year: number) => {
  return dayjs().year(year).month(month).toDate();
};

export function extractDateStringFromDate(date: ConfigType) {
  return date ? dayjs(date).format("DD.MM.YYYY") : "--.--.----";
}

export function displayDatesAsTimeslotWithDate(
  startDate: ConfigType,
  endDate: ConfigType,
) {
  return `${extractDateStringFromDate(startDate)} ${extractHourStringFromDate(
    startDate,
  )} - ${extractHourStringFromDate(endDate)}`;
}

export function extractHourStringFromDate(date: ConfigType) {
  return date ? dayjs(date).format("HH:mm") : "--:--";
}

export function changeHourToDate(hour: number) {
  return dayjs().hour(hour).minute(0).format("HH:mm");
}

export function dateWithHour(date: ConfigType, hour: number, minute = 0) {
  return dayjs(date).hour(hour).minute(minute).second(0).toDate();
}

export function dateWithTimeString(date: ConfigType, time: string) {
  const [hours, minutes] = time.split(":");
  return dayjs()
    .year(dayjs(date).year())
    .month(dayjs(date).month())
    .date(dayjs(date).date())
    .hour(Number(hours))
    .minute(Number(minutes))
    .second(0)
    .toDate();
}

export function create(date: ConfigType, hour: number) {
  return dayjs(date).hour(hour).minute(0).toDate();
}

export function mergeDayDateAndHourDate(
  dayDate: ConfigType,
  hourDate: ConfigType,
) {
  return dateWithHour(
    dayDate,
    dayjs(hourDate).hour(),
    dayjs(hourDate).minute(),
  );
}

export function displayDayDateAndHourDate(
  dayDate: ConfigType,
  hourDate: ConfigType,
) {
  return `${extractDateStringFromDate(dayDate)} ${extractHourStringFromDate(
    hourDate,
  )}`;
}

export function getDateAfter(
  date: ConfigType,
  duration: number,
  unit?: ManipulateType,
) {
  return dayjs(date).add(duration, unit).toDate();
}

export function displayTimeInHours(duration: number) {
  const durationObject = dayjs.duration(duration, "m");
  const hours = durationObject.hours();
  const minutes = durationObject.minutes();

  return `${
    hours === 0 ? "" : `${hours} ${hours === 1 ? "hour" : "hours"} `
  }${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
}

export function advanceDateByNMinutes(date: ConfigType, minutes: number) {
  return dayjs(date).add(minutes, "m").toDate();
}

export function nextDay(date: ConfigType) {
  return dayjs(date).add(1, "d").toDate();
}

export function advanceByMinutes(date: ConfigType, minutes: number) {
  return dayjs(date).add(minutes, "m").toDate();
}

export function displayDatesAsTimeslot(
  startDate: ConfigType,
  endDate: ConfigType,
) {
  return `${extractHourStringFromDate(startDate)} - ${extractHourStringFromDate(
    endDate,
  )}`;
}

export function displayDatesAsFullTimeslot(
  startDate: ConfigType,
  endDate: ConfigType,
) {
  return `${displayDateWithHours(startDate)} - ${extractHourStringFromDate(
    endDate,
  )}`;
}

export function convertISOStringToDate(date: string) {
  return dayjs(date).toDate();
}

export function daysBetween(startDate: ConfigType, endDate: ConfigType) {
  return Math.abs(dayjs(endDate).diff(startDate, "day"));
}

export function getWeekDayName(date: ConfigType) {
  return dayjs(date).format("dddd");
}

export function getWeekDayNameWithFrequency(
  date: ConfigType,
  frequency: Frequency,
) {
  const prefix = frequencyToPrefixMap.get(frequency);

  return `${prefix}${getWeekDayName(date)}`;
}

export function getWeekDayNameWithFrequencyAndDate(
  date: ConfigType,
  frequency: Frequency,
) {
  const frequencyDescription = frequencyToDescriptionMap.get(frequency);
  return `${frequencyDescription}, from ${displayDateWithHours(date)}`;
}

export function isSame(firstDate: ConfigType, secondDate: ConfigType) {
  return dayjs(firstDate).isSame(secondDate);
}

export const nextDayTimeSlot = () => {
  const nextDay = dayjs().add(1, "day");
  return {
    from: nextDay.startOf("day").toISOString(),
    to: nextDay.endOf("day").toISOString(),
  };
};

export const endOfWeek = (date: ConfigType) =>
  dayjs(date).endOf("week").toDate();

export const getTimeSlot = (date: ConfigType, duration: number) => {
  return {
    startDate: dayjs(date).toISOString(),
    endDate: advanceByMinutes(date, duration).toISOString(),
  };
};

export const weekOfYear = (date: ConfigType) => dayjs(date).week();

export const getDaysBetween = (startDate: ConfigType, endDate: ConfigType) => {
  const days = [];
  let currentDate = startDate;

  while (isBeforeOrSame(currentDate, endDate)) {
    days.push(currentDate);
    currentDate = nextDay(currentDate);
  }

  return days;
};

export const getClosestDateFromNow = (dates: ConfigType[]) => {
  const now = dayjs().toDate();
  const futureDates = dates.filter((date) => isAfter(date, now));
  futureDates.sort((a, b) => getTime(a) - getTime(b));

  return dayjs(futureDates[0]).toDate();
};

export const extractYearAndMonthFromDateToString = (date: ConfigType) => {
  const year = dayjs(date).year();
  const month = dayjs(date).month();
  return `${year}-${month}`;
};

export const timeDifferenceBetween = (end: ConfigType, start: ConfigType) => {
  const duration = dayjs.duration(dayjs(end).diff(start));
  return duration.asMinutes();
};

export function isTheSameDay(firstDate: ConfigType, secondDate: ConfigType) {
  return dayjs(firstDate).isSame(secondDate, "day");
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
  dayjs(endDate).diff(dayjs(startDate), "hour", true);

export const minutesBetween = (startDate: ConfigType, endDate: ConfigType) =>
  dayjs(endDate).diff(dayjs(startDate), "minute");

export const startOfDay = (date: ConfigType) =>
  dayjs(date).startOf("day").toDate();

export const endOfDay = (date: ConfigType) => dayjs(date).endOf("day").toDate();

export const startOfWeek = (date: ConfigType) =>
  dayjs(date).startOf("week").toDate();

export const getYearFromDate = (date: ConfigType) => dayjs(date).year();

export const isAtLeastOneDayBetween = (start: ConfigType, end: ConfigType) => {
  return dayjs(end).diff(start, "hours") >= 24;
};

export const isAtLeastHoursBetween = (
  start: ConfigType,
  end: ConfigType,
  hours: number,
) => {
  return dayjs(end).diff(start, "hours") >= hours;
};
