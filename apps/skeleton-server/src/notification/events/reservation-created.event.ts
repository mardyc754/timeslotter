import { Company, Reservation } from '@prisma/client';

import { ClientData, VisitWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCreatedEvent extends NotificationEvent {
  reservationName: Reservation['name'];
  visits: VisitWithDetailedVisitParts[];
  clientData: ClientData;
  frequency: Reservation['frequency'];

  constructor(
    reservationName: Reservation['name'],
    frequency: Reservation['frequency'],
    visits: VisitWithDetailedVisitParts[],
    clientData: ClientData,
    companyData: Company
  ) {
    super(NotificationType.RESERVATION_CREATED, companyData, clientData.email);
    this.reservationName = reservationName;
    this.visits = visits;
    this.clientData = clientData;
    this.frequency = frequency;
  }
}
