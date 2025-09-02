import { ClientData, NotificationVisit } from '@/tenancy/prisma/prismaTypes';
import { Frequency, Reservation } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCreatedEvent extends NotificationEvent {
  reservationName: Reservation['name'];
  visits: NotificationVisit[];
  frequency: Frequency;

  constructor(
    reservationName: Reservation['name'],
    frequency: Frequency,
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
