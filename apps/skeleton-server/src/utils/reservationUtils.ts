import {
  FrequencyValue,
  PaymentStatus,
  Status,
  type Visit
} from '@prisma/client';
import {
  advanceDateByDays,
  advanceDateByOneYear,
  isTheSameDay
} from '@timeslotter/date-utils';
import {
  BackendReservationCreationData,
  ReservationService
} from '@timeslotter/validation-schemas/forms/orderService';

import { calculateVisitCostAndDuration } from './costCalculation';
import { getHolidayBusyHours } from './holidays';
import { getFrequencyHelpers, timeslotsIntersection } from './timeslotUtils';
import { flattenNestedVisits } from './visits';

/**
 * Prepare visit data to be inserted into the database.
 * @param visitData - The frontend visit data based on which the backend visits will be created.
 * @returns An array of visit objects to be inserted into the database.
 */
export function prepareVisits(
  visitData: Pick<
    BackendReservationCreationData,
    'visitParts' | 'frequency' | 'serviceExtraRequirements'
  >,
  services: ReservationService[]
) {
  const { visitParts, frequency, serviceExtraRequirements } = visitData;

  const visitPartTimeslots = visitParts.map(
    ({ startDate, endDate, ...other }) => ({
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      ...other
    })
  );

  const lastEndDate = visitPartTimeslots.at(-1)!.endDate;

  const endDate =
    frequency !== FrequencyValue.ONCE
      ? new Date(advanceDateByOneYear(lastEndDate))
      : lastEndDate;

  const startDate = visitParts[0]?.startDate;
  const lastVisitPartEndDate = visitParts.at(-1)?.endDate;

  if (!startDate || !lastVisitPartEndDate) {
    throw new Error('Missing startDate or endDate');
  }

  const { step, advanceDateCallback, numberOfUnitsBetweenStartEndCallback } =
    getFrequencyHelpers(frequency);

  const firstVisitPartStartDate = visitParts[0]?.startDate;

  const holidayBusyHours = firstVisitPartStartDate
    ? getHolidayBusyHours([
        {
          startDate: new Date(firstVisitPartStartDate),
          endDate: new Date(endDate)
        }
      ])
    : [];

  const numberOfVisits = numberOfUnitsBetweenStartEndCallback
    ? numberOfUnitsBetweenStartEndCallback(endDate, firstVisitPartStartDate) + 1
    : 1;

  const unitSteps = [
    ...Array<unknown>(Math.ceil(numberOfVisits / (step || 1)))
  ].map((_, i) => i * step);

  return unitSteps.map((unit) => {
    const createdVisitParts = visitParts.map((visitPart) => {
      let visitPartStartDate = advanceDateCallback
        ? new Date(advanceDateCallback(visitPart.startDate, unit))
        : new Date(visitPart.startDate);
      let visitPartEndDate = advanceDateCallback
        ? new Date(advanceDateCallback(visitPart.endDate, unit))
        : new Date(visitPart.endDate);

      // if the visit part is on a holiday, move it to the closest non-holiday day
      while (
        holidayBusyHours.some(({ startDate }) =>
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
      amount: calculateVisitCostAndDuration(
        visitParts,
        services,
        serviceExtraRequirements
      ).totalCost,
      stripeServicePayments: services
        .filter((service) => service.stripeProductId)
        .map((service) => ({
          serviceId: service.serviceId,
          productId: service.stripeProductId,
          priceId: service.unit?.stripePriceId ?? null,
          unitPrice: service.unit?.price ?? null
        })),
      stripeServiceExtraRequirementPayments: serviceExtraRequirements
        .filter(
          (serviceExtraRequirement) => serviceExtraRequirement.stripeProductId
        )
        .map((serviceExtraRequirement) => ({
          serviceExtraRequirementId: serviceExtraRequirement.id,
          productId: serviceExtraRequirement.stripeProductId,
          priceId: serviceExtraRequirement.stripePriceId,
          unitPrice: serviceExtraRequirement.price ?? null
        }))
    };

    return {
      // detergentsCost,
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
