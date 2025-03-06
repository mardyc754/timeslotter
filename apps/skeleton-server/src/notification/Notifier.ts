import { Reservation } from '@prisma/client';

import {
  ReservationWithDetailedVisitParts,
  VisitPartWithService,
  VisitWithDetailedVisitParts,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

export abstract class Notifier {
  abstract informAboutCreatedReservation(
    email: string,
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[]
  ): void;

  abstract informAboutConfirmedReservation(
    email: string,
    reservation: ReservationWithDetailedVisitParts
  ): void;

  abstract informAboutCancelledReservation(
    email: string,
    reservation: ReservationWithDetailedVisitParts
  ): void;

  abstract informAboutChangedVisitStatus(
    email: string,
    visit: VisitWithVisitPartsWithServices
  ): void;

  abstract informAboutChangedVisitData(
    email: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ): void;

  abstract informAboutCancelledVisit(
    email: string,
    visitPart: VisitPartWithService
  ): void;

  abstract informAboutCancelledVisitPart(
    email: string,
    visitPart: VisitPartWithService
  ): void;
}
