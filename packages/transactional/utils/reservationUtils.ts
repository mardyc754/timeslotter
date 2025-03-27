import { FrequencyValue, Visit } from "./types";

function formatDate(date: Date | undefined) {
  return date ? date.toLocaleString() : "--.--.----, --:--";
}

export function extractHoursFromDate(date: Date | undefined) {
  return (
    date?.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }) ?? "--:--"
  );
}

export function extractDateFromDate(date: Date | undefined) {
  return date?.toLocaleDateString() ?? "--.--.----";
}

export function getStartEndDateFromVisits(visits: Visit[]) {
  const startEndDates = visits.flatMap((visit) => {
    return visit.visitParts.reduce((acc, visitPart) => {
      acc.push(visitPart.startDate);
      acc.push(visitPart.endDate);

      return acc;
    }, [] as Date[]);
  });

  startEndDates.sort((a, b) => {
    return a.getTime() - b.getTime();
  });

  return {
    startDate: formatDate(startEndDates[0]),
    endDate: formatDate(startEndDates[startEndDates.length - 1]),
  };
}

export function getFrequencyDescription(frequency: FrequencyValue) {
  const reservationFrequencyMap = {
    ONCE: "Once",
    ONCE_A_WEEK: "Once a week",
    EVERY_TWO_WEEKS: "Every two weeks",
    ONCE_A_MONTH: "Once a month",
  };
  return reservationFrequencyMap[frequency];
}
