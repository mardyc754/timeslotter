import { ReservationCancelledEvent } from '@/notification/events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '@/notification/events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '@/notification/events/reservation-created.event';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import {
  Employee,
  FrequencyValue,
  type Reservation,
  Status
} from '@prisma/client';
import type { RequireAtLeastOne } from 'type-fest';

import { prismaExclude } from '@/lib/prismaExclude';

import { PrismaService } from '@/common/prisma.service';

import type { ReservationCreationData } from '@/schemas/reservation';

import {
  includeFullReservationDetails,
  reservationWithGivenStatuses,
  serviceInclude,
  serviceWithUnit,
  visitPartWithEmployee,
  visitPartstWithGivenStatuses
} from '@/queries/serviceQuery';

import {
  advanceDateByOneYear,
  isAfter,
  isAtLeastOneDayBetween
} from '@/utils/dateUtils';
import {
  checkReservationConflict,
  createVisits,
  formatSixDigitNumber
} from '@/utils/reservationUtils';
import { flattenNestedReservationServices } from '@/utils/visits';

export type ReservationQueryOptions = RequireAtLeastOne<{
  includeVisits: boolean;
  includeServices: boolean;
  includeAddress: boolean;
  employeeId: number;
}>;

@Injectable()
export class ReservationService {
  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2
  ) {}

  public async getAllReservations(statuses: Status[] = []) {
    return await this.prisma.$transaction(async (tx) => {
      const allReservations = await tx.reservation.findMany({
        where: {
          ...reservationWithGivenStatuses(statuses)
        },
        include: {
          visits: {
            include: {
              visitParts: visitPartWithEmployee
            }
          },
          services: serviceInclude,
          address: true
        }
      });

      return (
        allReservations.map((reservation) => ({
          ...reservation,
          visits: reservation.visits,
          services: flattenNestedReservationServices(reservation.services)
        })) ?? null
      );
    });
  }

  public async getReservationByName(name: Reservation['name']) {
    const reservationData = await this.prisma.reservation.findUnique({
      where: { name },
      ...includeFullReservationDetails
    });

    if (!reservationData) {
      return null;
    }

    return {
      ...reservationData,
      visits: reservationData.visits,
      services: flattenNestedReservationServices(reservationData.services)
    };
  }

  public async getVisits(name: Reservation['name']) {
    const reservation = await this.getReservationByName(name);

    if (!reservation) {
      return null;
    }

    const visits = await this.prisma.visit.findMany({
      where: { reservationId: reservation.id },
      include: {
        visitParts: visitPartWithEmployee
      }
    });

    return visits ?? [];
  }

  /**
   * Create reservation
   *
   * Example body:
   *
   * ```json
   * {
   *     "frequency": "EVERY_TWO_WEEKS",
   *     "detergentsCost": 15,
   *     "visitParts": [
   *         {
   *             "serviceId": 1,
   *             "numberOfUnits": 44,
   *             "employeeId": 9,
   *             "startDate": "2024-01-16T09:30:00.000Z",
   *             "endDate": "2024-01-16T13:54:00.000Z",
   *             "cost": 220
   *         }
   *     ],
   *     "bookerEmail": "test@example.com",
   *     "address": {
   *         "street": "Testowa",
   *         "houseNumber": "123",
   *         "postCode": "31-526"
   *     },
   *     "contactDetails": {
   *         "firstName": "Jan",
   *         "lastName": "Testowy",
   *         "email": "test@example.com",
   *         "phone": "+48123456789"
   *     },
   *     "services": [
   *         {
   *             "serviceId": 1,
   *             "isMainServiceForReservation": true
   *         }
   *     ],
   *     "extraInfo": null
   * }
   * ```
   * @param data
   * @returns
   */
  public async createReservation(data: ReservationCreationData) {
    const allPendingReservations = await this.prisma.reservation.findMany({
      where: {
        visits: {
          some: {
            visitParts: {
              some: {
                ...visitPartstWithGivenStatuses([
                  Status.ACTIVE,
                  Status.TO_BE_CONFIRMED
                ]),
                employeeId: {
                  in: data.visitParts.map(({ employeeId }) => employeeId)
                }
              }
            }
          }
        }
      },
      ...includeFullReservationDetails
    });

    const {
      bookerEmail,
      frequency,
      address,
      contactDetails,
      visitParts: firstVisitParts,
      services,
      extraInfo
    } = data;

    const booker = await this.prisma.client.findUnique({
      where: { companyId_email: { email: bookerEmail, companyId: 1 } }
    });

    const bookerId = booker?.id;

    const { firstName: bookerFirstName, lastName: bookerLastName } =
      contactDetails;

    const visitPartTimeslots = firstVisitParts.map(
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

    const visitPartEmployees = visitPartTimeslots.map(
      ({ employeeId }) => employeeId
    );
    const allPendingVisits = allPendingReservations.flatMap(
      (reservation) => reservation.visits
    );

    const newVisits = createVisits(data, frequency, endDate.toISOString());

    const conflicts = checkReservationConflict(
      newVisits,
      allPendingVisits,
      visitPartEmployees
    );

    if (conflicts.length > 0) {
      throw new ConflictException(
        'Cannot create reservation because of conflicting dates with other reservations'
      );
    }

    if (!lastEndDate) {
      throw new BadRequestException('End date is required');
    }

    const highestIdReservation = await this.prisma.reservation.findFirst({
      orderBy: {
        id: 'desc'
      },
      select: {
        id: true
      }
    });

    const createdReservation = await this.prisma.reservation.create({
      data: {
        name: formatSixDigitNumber((highestIdReservation?.id ?? 0) + 1),
        frequency,
        bookerFirstName,
        bookerLastName,
        extraInfo,
        visits: {
          create: newVisits.map((visit) => ({
            ...visit,
            visitParts: {
              create: visit.visitParts.map((visitPart) => ({
                ...visitPart,
                status: Status.TO_BE_CONFIRMED
              }))
            }
          }))
        },
        address: {
          create: address
        },
        client: {
          connectOrCreate: {
            where: {
              id: bookerId,
              companyId_email: { companyId: 1, email: bookerEmail }
            },
            create: {
              email: bookerEmail,
              firstName: bookerFirstName,
              lastName: bookerLastName,
              companyId: 1
            }
          }
        },
        services: {
          createMany: {
            data: services
          }
        }
      },
      include: {
        visits: {
          include: {
            // visitParts: visitPartWithEmployee
            visitParts: {
              include: {
                employee: {
                  select: prismaExclude('Employee', ['password'])
                },
                service: serviceWithUnit
              }
            }
          }
        },
        client: {
          select: {
            id: true,
            email: true,
            company: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true
              }
            }
          }
        }
        // services: serviceInclude,
        // address: true
      }
    });

    const {
      visits,
      client: { company, ...clientData },
      ...createdReservationData
    } = createdReservation;
    const employees = visits.flatMap((visit) =>
      visit.visitParts.map((visitPart) => visitPart.employee)
    );

    this.eventEmitter.emit(
      'reservation.created',
      new ReservationCreatedEvent(
        clientData.email,
        createdReservation.name,
        visits,
        employees,
        1, // TODO: hardcoded companyId for now, make it dynamic, passed from the request
        {
          ...clientData,
          phone: contactDetails.phone,
          firstName: contactDetails.firstName,
          lastName: contactDetails.lastName,
          email: contactDetails.email
        },
        createdReservation.frequency,
        company
      )
    );

    return createdReservationData;
  }

  public async cancelReservation(name: Reservation['name']) {
    // return await this.prisma.$transaction(async (tx) => {
    const oldReservation = await this.getReservationByName(name);
    if (!oldReservation) {
      throw new NotFoundException({
        message: `Reservation with name=${name} not found`
      });
    }

    const reservationVisits = await this.prisma.visit.findMany({
      where: { reservationId: oldReservation.id },
      include: {
        visitParts: visitPartWithEmployee
      }
    });

    if (!reservationVisits) {
      return oldReservation;
    }

    const visitPartsAfterNow = reservationVisits
      .flatMap(({ visitParts }) =>
        visitParts.filter(({ startDate }) => isAfter(startDate, new Date()))
      )
      .map(({ id }) => id);

    await this.prisma.reservation.update({
      where: { name },
      data: {
        visits: {
          update: oldReservation.visits.map((visit) => ({
            where: { id: visit.id },
            data: {
              detergentsCost: 0,
              canDateBeChanged: false,
              visitParts: {
                updateMany: visit.visitParts.map((visitPart) => ({
                  where: { id: { in: visitPartsAfterNow } },
                  data: {
                    status: Status.CANCELLED,
                    cost: isAtLeastOneDayBetween(
                      new Date(),
                      visitPart.startDate
                    )
                      ? 0
                      : visitPart.cost.toNumber() / 2
                  }
                }))
              }
            }
          }))
        }
      }
    });

    const canceledReservation = await this.getReservationByName(name);

    if (!canceledReservation) {
      throw new NotFoundException({
        message: `Reservation with name=${name} not found`
      });
    }

    this.eventEmitter.emit(
      'reservation.cancelled',
      new ReservationCancelledEvent(
        canceledReservation.client.email,
        canceledReservation,
        1 // TODO: hardcoded companyId for now, make it dynamic, passed from the request
      )
    );

    return canceledReservation;
  }

  public async confirmReservation(
    reservationName: Reservation['name'],
    employeeId: Employee['id']
  ) {
    return await this.prisma.$transaction(async (tx) => {
      await tx.visitPart.updateMany({
        where: {
          visit: { reservation: { name: reservationName } },
          employeeId
        },
        data: {
          status: Status.ACTIVE
        }
      });

      const reservation = await this.getReservationByName(reservationName);

      if (!reservation) {
        throw new NotFoundException({
          message: `Reservation with name=${reservationName} not found`
        });
      }

      this.eventEmitter.emit(
        'reservation.confirmed',
        new ReservationConfirmedEvent(
          reservation.client.email,
          reservation,
          1 // TODO: hardcoded companyId for now, make it dynamic, passed from the request
        )
      );

      return reservation;
    });
  }
}
