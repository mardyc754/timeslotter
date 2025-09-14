import { type EventAttributes, type EventStatus, createEvents } from 'ics';

import type { AuthenticatedUser } from '@timeslotter/validation-schemas/api/auth';
import type { Employee } from '@timeslotter/validation-schemas/api/employee';
import type {
  ReservationWithExtendedVisits,
  ReservationWithVisits,
  VisitPartWithServiceAndReservation
} from '@timeslotter/validation-schemas/api/reservation';

import type { VisitEvent } from '@/components/organisms/scheduler/Scheduler';

import { ReservationStatus } from '@/types/enums';

import { convertISOStringToDate } from '@timeslotter/date-utils';

import {
  createReservationTitle,
  createReservationTitleForEmployee
} from './reservationUtils';
import { generateAddressAsString, getUserFullName } from './userUtils';
import { getStatusFromVisitParts, getVisitStartEndDates } from './visitUtils';

const reservationStatusesToEventOnes = new Map([
  [ReservationStatus.TO_BE_CONFIRMED, 'TENTATIVE'],
  [ReservationStatus.ACTIVE, 'CONFIRMED'],
  [ReservationStatus.CLOSED, 'CANCELLED'],
  [ReservationStatus.TO_BE_CANCELLED, 'TENTATIVE'],
  [ReservationStatus.CANCELLED, 'CANCELLED'],
  [ReservationStatus.UNKNOWN, 'TENTATIVE']
]);

// client events
export const getEventsForClient = (reservation: ReservationWithVisits) => {
  const visits =
    reservation.visits.filter((visit) => {
      const visitStatus = getStatusFromVisitParts(visit.visitParts);
      return (
        visitStatus !== ReservationStatus.CLOSED &&
        visitStatus !== ReservationStatus.CANCELLED
      );
    }) ?? [];

  const title = createReservationTitle(reservation);

  return visits.map((visit) => {
    const { startDate, endDate } = getVisitStartEndDates(visit);
    return {
      title: title,
      start: convertISOStringToDate(startDate),
      end: convertISOStringToDate(endDate),
      resource: {
        visitId: visit.id,
        serviceFullName:
          reservation.services.find((service) => {
            return service.isMainServiceForReservation;
          })?.name ?? 'Visit Details',
        reservationName: reservation.name,
        groupId: reservation.id,
        stripeCouponId: reservation.stripeCouponId ?? null
      }
    };
  });
};

// employee events
export const getEventsForEmployee = (
  visits: VisitPartWithServiceAndReservation[]
) => {
  return visits
    .filter(
      (visit) =>
        (visit.status as ReservationStatus) !== ReservationStatus.CANCELLED
    )
    .map((visit) => {
      return {
        title: createReservationTitleForEmployee(
          visit.reservation,
          visit.service
        ),
        start: convertISOStringToDate(visit.startDate),
        end: convertISOStringToDate(visit.endDate),
        resource: {
          visitId: visit.id,
          serviceFullName: visit.service.name,
          groupId: visit.reservation.id
        }
      };
    });
};

export const getMaxEndDateFromReservationVisits = (visits: VisitEvent[]) => {
  const endDates = visits.map((visit) => visit.end!);

  const maxDate = Math.max(...endDates.map((date) => new Date(date).getTime()));

  return new Date(maxDate);
};

const generateIcsFile = async (
  events: EventAttributes[],
  calendarNamePrefix: string,
  calendarNameSuffix?: string
) => {
  const filename = `${calendarNamePrefix}${
    calendarNameSuffix ? `- ${calendarNameSuffix}` : ''
  }.ics`;
  const file = await new Promise<File>((resolve, reject) => {
    createEvents(events, (error, value) => {
      if (error) {
        reject(error);
      }

      resolve(
        new File([value], filename, {
          type: 'text/calendar'
        })
      );
    });
  });

  const url = URL.createObjectURL(file);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;

  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  URL.revokeObjectURL(url);
};

export const generateIcsForClient = async (
  reservationList: ReservationWithExtendedVisits[],
  owner: AuthenticatedUser,
  extraOptions?: Partial<{
    calendarNameSuffix: string;
  }>
) => {
  const calendarNamePrefix = getUserFullName(owner) ?? 'Visit calendar';

  const events = reservationList.flatMap((reservation) => {
    const { visits, address, extraInfo } = reservation;

    return visits.map((visit) => {
      const numberOfVisitParts = visit.visitParts.length;

      const visitStatus = getStatusFromVisitParts(visit.visitParts);

      return {
        start: convertISOStringToDate(visit.visitParts[0]!.startDate).getTime(),
        end: convertISOStringToDate(
          visit.visitParts[numberOfVisitParts - 1]!.endDate
        ).getTime(),
        calName: calendarNamePrefix,
        title: createReservationTitle(reservation),
        location: address ? generateAddressAsString(address) : undefined,
        description: extraInfo ?? undefined,
        status: reservationStatusesToEventOnes.get(visitStatus) as
          | EventStatus
          | undefined
      } satisfies EventAttributes;
    });
  });

  await generateIcsFile(
    events,
    calendarNamePrefix,
    extraOptions?.calendarNameSuffix
  );
};

export const generateIcsFileForEmployee = async (
  visitEvents: VisitPartWithServiceAndReservation[],
  owner: Employee,
  extraOptions?: Partial<{
    calendarNameSuffix: string;
    organizer: EventAttributes['organizer'];
    attendees: EventAttributes['attendees'];
    location: EventAttributes['location'];
  }>
) => {
  const calendarNamePrefix = getUserFullName(owner) ?? 'Visit calendar';

  const events = visitEvents
    .filter(
      (visit) =>
        ![ReservationStatus.CLOSED, ReservationStatus.CANCELLED].includes(
          visit.status
        )
    )
    .map((visitEvent) => {
      const { reservation, service, startDate, endDate } = visitEvent;

      return {
        startOutputType: 'local',
        start: new Date(startDate).getTime(),
        end: new Date(endDate).getTime(),
        title: createReservationTitleForEmployee(reservation, service),
        calName: calendarNamePrefix,
        location: reservation.address
          ? generateAddressAsString(reservation.address)
          : undefined,
        status: reservationStatusesToEventOnes.get(visitEvent.status) as
          | EventStatus
          | undefined
      } satisfies EventAttributes;
    });

  await generateIcsFile(
    events,
    calendarNamePrefix,
    extraOptions?.calendarNameSuffix
  );
};
