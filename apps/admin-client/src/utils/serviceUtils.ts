import {
  advanceByMinutes,
  dateWithHour,
  isAfterOrSame,
  isBeforeOrSame,
  minutesBetween,
  nextDay
} from '@timeslotter/date-utils';
import type {
  OrderedService,
  OrderedVisitPart,
  Service
} from '@timeslotter/validation-schemas/api/services';
import { Timeslot } from '@timeslotter/validation-schemas/forms/orderService';
import { ConfigType, Dayjs } from 'dayjs';
import { difference } from 'lodash';

export const calculateServiceCostAndDuration = (
  orderedService: OrderedService | undefined
) => {
  if (!orderedService?.unit) {
    return { totalCost: 0, durationInMinutes: 0 };
  }

  const { unit, visitParts } = orderedService;

  return visitParts.reduce(
    (acc, visitPart) => {
      const { totalCost: cost, durationInMinutes: duration } =
        calculateVisitPartCostAndDuration(visitPart, unit);

      return {
        totalCost: acc.totalCost + cost,
        durationInMinutes: acc.durationInMinutes + duration
      };
    },
    { totalCost: 0, durationInMinutes: 0 }
  );
};

export const calculateVisitPartCostAndDuration = (
  visitPart: OrderedVisitPart,
  unit: Service['unit']
) => {
  if (!unit) {
    return { totalCost: 0, durationInMinutes: 0 };
  }

  const { numberOfUnits } = visitPart;

  return {
    totalCost: numberOfUnits * unit.price,
    durationInMinutes: numberOfUnits * unit.duration
  };
};

function getDisplayedHours(
  currentDate: ConfigType,
  start: number,
  end: number,
  step: number
) {
  const hourList: string[] = [];

  const date = currentDate ?? nextDay(new Date());

  const startHour = dateWithHour(date, start).toISOString();
  const endHour = dateWithHour(date, end).toISOString();

  const minutesDifference = minutesBetween(startHour, endHour);

  for (let i = 0; i <= minutesDifference; i += step) {
    const hour = advanceByMinutes(startHour, i).toISOString();
    hourList.push(hour);
  }

  return hourList;
}

export function getHourAvailabilityData(
  currentDate: ConfigType,
  busyHours: Timeslot[]
) {
  return getDisplayedHours(currentDate, 7, 19, 30).map((hour) => ({
    hour,
    available: busyHours.reduce((acc, busyHour) => {
      const isBusy =
        isAfterOrSame(hour, busyHour.startDate) &&
        isBeforeOrSame(hour, busyHour.endDate);
      return acc && !isBusy;
    }, true)
  }));
}

export function findMainService(services: Array<OrderedService | undefined>) {
  return services.find((service) => service?.isMainServiceForReservation);
}

export function getStartDateForService(
  orderedServices: Array<OrderedService | undefined>,
  positionOnList: number,
  baseStartDate: ConfigType
) {
  const mainService = findMainService(orderedServices);

  const services = [
    mainService,
    ...difference(orderedServices, [mainService])
  ].slice(0, positionOnList);

  return services.reduce((acc, service) => {
    const duration = calculateServiceCostAndDuration(service).durationInMinutes;

    return advanceByMinutes(acc, duration) as NonNullable<ConfigType>;
  }, baseStartDate);
}

export const getLabelForServiceUnit = (service: Service) => {
  const { unit } = service;
  return unit ? `${unit.price} PLN/${unit.shortName}` : '---';
};
