import { Reservation } from '@timeslotter/skeleton-db';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { ClientData, NotificationVisit } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCreatedEvent extends NotificationEvent {
  reservationName: Reservation['name'];
  visits: NotificationVisit[];
  frequency: Reservation['frequency'];

  constructor(
    reservationName: Reservation['name'],
    frequency: Reservation['frequency'],
    visits: NotificationVisit[],
    clientData: ClientData,
    companyData: Company
  ) {
    super(NotificationType.RESERVATION_CREATED, companyData, clientData);
    this.reservationName = reservationName;
    this.visits = visits;
    this.frequency = frequency;
  }
}
