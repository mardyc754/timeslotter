import type { Company } from '@prisma/client';

import {
  ClientData,
  ReservationWithDetailedVisitParts
} from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationConfirmedEvent extends NotificationEvent {
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    clientData: ClientData,
    reservation: ReservationWithDetailedVisitParts,
    companyData: Company
  ) {
    super(NotificationType.RESERVATION_CONFIRMED, companyData, clientData);
    this.reservation = reservation;
  }
}
