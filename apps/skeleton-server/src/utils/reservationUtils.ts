import {
  advanceDateBy,
  advanceDateByDays,
  advanceDateByOneYear,
  getTime,
  isAtLeastHoursBetween,
  isTheSameDay,
  numberOfBetween
} from '@timeslotter/date-utils';
import {
  Frequency,
  FrequencyValue,
  PaymentStatus,
  Status,
  type Visit,
  VisitPart
} from '@timeslotter/db-reservation-app';
import { BookingRules } from '@timeslotter/validation-schemas/api/company';
import {
  BackendReservationCreationData,
  ReservationService
} from '@timeslotter/validation-schemas/forms/orderService';

import { calculateVisitCostAndDuration } from './costCalculation';
import { getHolidayBusyHours } from './holidays';
import {
  getFreeWeekdaysInTimeframe,
  timeslotsIntersection
} from './timeslotUtils';
import { flattenNestedVisits } from './visits';

/**
 * Prepare visit data to be inserted into the database.
 * @param visitData - The frontend visit data based on which the backend visits will be created.
 * @returns An array of visit objects to be inserted into the database.
 */
export function prepareVisits(
  visitData: Pick<
    BackendReservationCreationData,
    'visitParts' | 'serviceExtraRequirements'
  >,
  frequency: Frequency,
  services: ReservationService[],
  bookingRules: BookingRules
) {
  const { visitParts, serviceExtraRequirements } = visitData;

  const visitPartTimeslots = visitParts.map(
    ({ startDate, endDate, ...other }) => ({
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      ...other
    })
  );

  const lastEndDate = visitPartTimeslots.at(-1)!.endDate;

  const endDate = frequency.reoccurrenceType
    ? new Date(advanceDateByOneYear(lastEndDate))
    : lastEndDate;

  const startDate = visitParts[0]?.startDate;
  const lastVisitPartEndDate = visitParts.at(-1)?.endDate;

  if (!startDate || !lastVisitPartEndDate) {
    throw new Error('Missing startDate or endDate');
  }

  const firstVisitPartStartDate = visitParts[0]?.startDate;

  const holidayBusyHours = firstVisitPartStartDate
    ? getHolidayBusyHours([
        {
          startDate: new Date(firstVisitPartStartDate),
          endDate: new Date(endDate)
        }
      ])
    : [];

  const freeWeekdaysBusyHours = firstVisitPartStartDate
    ? getFreeWeekdaysInTimeframe(
        {
          startDate: new Date(firstVisitPartStartDate),
          endDate: new Date(endDate)
        },
        bookingRules
      )
    : [];

  const freeDaysBusyHours = [...holidayBusyHours, ...freeWeekdaysBusyHours];
  freeDaysBusyHours.sort((a, b) => getTime(a.startDate) - getTime(b.startDate));

  const numberOfVisits =
    frequency.reoccurrenceType !== null
      ? numberOfBetween(
          endDate,
          firstVisitPartStartDate,
          frequency.reoccurrenceType
        ) + 1
      : 1;

  const unitSteps = [
    ...Array<unknown>(Math.ceil(numberOfVisits / (frequency.reoccurrence || 1)))
  ].map((_, i) => i * frequency.reoccurrence);

  return unitSteps.map((unit) => {
    const createdVisitParts = visitParts.map((visitPart) => {
      let visitPartStartDate =
        frequency.reoccurrenceType !== null
          ? new Date(
              advanceDateBy(
                visitPart.startDate,
                unit,
                frequency.reoccurrenceType
              )
            )
          : new Date(visitPart.startDate);
      let visitPartEndDate =
        frequency.reoccurrenceType !== null
          ? new Date(
              advanceDateBy(visitPart.endDate, unit, frequency.reoccurrenceType)
            )
          : new Date(visitPart.endDate);

      // if the visit part is on a holiday, move it to the closest non-holiday day
      while (
        freeDaysBusyHours.some(({ startDate }) =>
          isTheSameDay(startDate, visitPartStartDate)
        )
      ) {
        visitPartStartDate = advanceDateByDays(visitPartStartDate, 1);
        visitPartEndDate = advanceDateByDays(visitPartEndDate, 1);
      }

      return {
        ...visitPart,
        status: Status.TO_BE_CONFIRMED,
        startDate: visitPartStartDate,
        endDate: visitPartEndDate
      };
    });

    const payment = {
      status: PaymentStatus.NOT_PAID,
      amount:
        calculateVisitCostAndDuration(
          visitParts,
          services,
          serviceExtraRequirements
        ).totalCost *
        (1 - (frequency.discountPercentage ?? 0) / 100),
      servicePayments: services
        .filter((service) => !!service.defaultPriceId)
        .map((service) => service.defaultPriceId),
      serviceExtraRequirementPayments: serviceExtraRequirements
        .filter(
          (serviceExtraRequirement) => !!serviceExtraRequirement.defaultPriceId
        )
        .map(
          (serviceExtraRequirement) => serviceExtraRequirement.defaultPriceId
        )
    };

    return {
      visitParts: createdVisitParts,
      payment
    };
  });
}

export function shouldChangeVisitFrequency(
  oldFrequency: FrequencyValue,
  newFrequency: FrequencyValue
) {
  return (
    oldFrequency !== newFrequency &&
    ![oldFrequency, newFrequency].includes(FrequencyValue.ONCE)
  );
}

export function changeStatus(visit: Visit, newStatus: Status) {
  return {
    ...visit,
    status: newStatus
  };
}

export function changeMultipleVisitsStatus(visits: Visit[], newStatus: Status) {
  return visits.map((visit) => ({
    ...visit,
    status: newStatus
  }));
}

export const checkReservationConflict = (
  createdVisits: ReturnType<typeof prepareVisits>,
  allPendingVisits: ReturnType<typeof flattenNestedVisits>,
  visitPartEmployees: number[]
) => {
  const allPendingVisitParts = allPendingVisits
    .flatMap((visit) => visit.visitParts)
    .filter((visitPart) => visitPartEmployees.includes(visitPart.employeeId));

  allPendingVisitParts.sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  return visitPartEmployees.flatMap((employeeId) =>
    timeslotsIntersection([
      allPendingVisitParts.filter(
        (visitPart) => visitPart.employeeId === employeeId
      ),
      [...createdVisits]
        .map(({ visitParts }) =>
          visitParts
            .filter((visitPart) => visitPart.employeeId === employeeId)
            .map(({ startDate, endDate }) => ({
              startDate: new Date(startDate),
              endDate: new Date(endDate)
            }))
        )
        .flat()
    ])
  );
};

export function formatSixDigitNumber(num: number) {
  const intNum = Math.abs(Math.trunc(num));

  return intNum.toString().padStart(6, '0');
}

export const calculateVisitPartCancellationCost = (
  visitPart: VisitPart,
  bookingRules: BookingRules
) => {
  return isAtLeastHoursBetween(
    new Date(),
    visitPart.startDate,
    bookingRules.hoursWithoutFreeCancellation
  )
    ? 0
    : visitPart.cost.toNumber() /
        (bookingRules.percentageToPayOnCancellation * 0.01);
};
