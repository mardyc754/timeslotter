import { Frequency } from "./enums";

export const frequencyToDescriptionMap = new Map([
  [Frequency.ONCE, "Once"],
  [Frequency.ONCE_A_WEEK, "Once a week"],
  [Frequency.EVERY_TWO_WEEKS, "Every two weeks"],
  [Frequency.ONCE_A_MONTH, "Once a month"],
]);

export const frequencyToPrefixMap = new Map([
  [Frequency.ONCE, ""],
  [Frequency.ONCE_A_WEEK, "Every "],
  [Frequency.EVERY_TWO_WEEKS, "Every second "],
  [Frequency.ONCE_A_MONTH, "Once a month on "],
]);

export const weekdayNumberToName = new Map<number, string>([
  [0, "Sunday"],
  [1, "Monday"],
  [2, "Tuesday"],
  [3, "Wednesday"],
  [4, "Thursday"],
  [5, "Friday"],
  [6, "Saturday"],
]);

export const weekdayOptions = Array.from(weekdayNumberToName.entries()).map(
  ([value, label]) => ({
    value,
    label,
  }),
);
