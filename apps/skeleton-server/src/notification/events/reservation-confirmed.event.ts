import {
  ClientData,
  ReservationWithDetailedVisitParts
} from '@/tenancy/prisma/prismaTypes';
import type { Company } from '@timeslotter/validation-schemas/api/company';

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
