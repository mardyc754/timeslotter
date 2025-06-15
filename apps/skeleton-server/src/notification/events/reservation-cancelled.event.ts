import {
  ClientData,
  ReservationWithDetailedVisitParts
} from '@/common/prismaTypes';

import type { Company } from '@/schemas/company';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCancelledEvent extends NotificationEvent {
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    clientData: ClientData,
    reservation: ReservationWithDetailedVisitParts,
    companyData: Company
  ) {
    super(NotificationType.RESERVATION_CANCELLED, companyData, clientData);
    this.reservation = reservation;
  }
}
