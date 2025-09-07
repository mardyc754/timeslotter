import { convertISOStringToDate } from '@timeslotter/date-utils';
import type { AdminUser } from '@timeslotter/validation-schemas/api/auth';
import type {
  EmployeeWithVisits,
  ReservationWithVisits,
  VisitPartWithServiceAndReservation
} from '@timeslotter/validation-schemas/api/reservation';
import { type EventAttributes, createEvents } from 'ics';
import { omit } from 'lodash';

import type { VisitEvent } from '@/components/organisms/scheduler/Scheduler';

import { ReservationStatus } from '@/types/enums';

import {
  createReservationTitle,
  createReservationTitleForEmployee,
  createVisitPartTitleForAdmin
} from './reservationUtils';
import { getUserFullName } from './userUtils';
import { getStatusFromVisitParts, getVisitStartEndDates } from './visitUtils';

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
        groupId: reservation.id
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

// admin events
export const getEventsForAdmin = (employees: EmployeeWithVisits[]) => {
  return employees.map((employee) => ({
    ...omit(employee, 'visitParts'),
    visits: employee.visitParts
      .filter(
        (visit) =>
          (visit.status as ReservationStatus) !== ReservationStatus.CANCELLED
      )
      .map((visit) => ({
        title: createVisitPartTitleForAdmin(employee, visit),
        start: convertISOStringToDate(visit.startDate),
        end: convertISOStringToDate(visit.endDate),
        resource: {
          visitId: visit.id,
          serviceFullName: visit.service.name,
          groupId: employee.id
        }
      }))
  }));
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

export const generateIcsFileForAdmin = async (
  visitEvents: VisitEvent[],
  owner: AdminUser,
  extraOptions?: Partial<{
    calendarNameSuffix: string;
    organizer: EventAttributes['organizer'];
    attendees: EventAttributes['attendees'];
    location: EventAttributes['location'];
  }>
) => {
  const calendarNamePrefix = getUserFullName(owner) ?? 'Visit calendar';

  const events = visitEvents.map((visitEvent) => {
    const { start, end, title } = visitEvent;

    return {
      startOutputType: 'local',
      start: start!.getTime(),
      end: end!.getTime(),
      title: title,
      calName: calendarNamePrefix,
      attendees: extraOptions?.attendees,
      organizer: extraOptions?.organizer,
      location: extraOptions?.location
    } satisfies EventAttributes;
  });

  await generateIcsFile(
    events,
    calendarNamePrefix,
    extraOptions?.calendarNameSuffix
  );
};
