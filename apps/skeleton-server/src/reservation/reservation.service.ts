import { BookingRulesService } from '@/company/booking-rules/booking-rules.service';
import { CompanyService } from '@/company/company.service';
import { reservationEvent } from '@/notification/base/constants';
import { ReservationCancelledEvent } from '@/notification/events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '@/notification/events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '@/notification/events/reservation-created.event';
import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { isAfter } from '@timeslotter/date-utils';
import {
  Employee,
  PrismaClient,
  type Reservation,
  Status
} from '@timeslotter/skeleton-db';
import type { BackendReservationCreationData } from '@timeslotter/validation-schemas/forms/orderService';
import type { RequireAtLeastOne } from 'type-fest';

import {
  includeFullPaymentData,
  includeFullReservationDetails,
  reservationWithGivenStatuses,
  selectClientWithCompany,
  serviceInclude,
  visitPartWithEmployee,
  visitPartWithEmployeeAndService,
  visitPartstWithGivenStatuses,
  visitWithVisitPartWithEmployeeAndService
} from '@/common/prismaQuery';

import {
  calculateVisitPartCancellationCost,
  checkReservationConflict,
  formatSixDigitNumber,
  prepareVisits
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
    private companyService: CompanyService,
    private eventEmitter: EventEmitter2,
    private readonly bookingRulesService: BookingRulesService,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient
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
              visitParts: visitPartWithEmployee,
              payment: includeFullPaymentData
            }
          },
          services: serviceInclude,
          address: true,
          frequency: true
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

  private async getAllPendingReservations(
    data: BackendReservationCreationData
  ) {
    return await this.prisma.reservation.findMany({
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
  }

  public async getReservationByName(name: Reservation['name']) {
    const reservationData = await this.prisma.reservation.findUnique({
      where: { name },
      ...includeFullReservationDetails
    });

    if (!reservationData) {
      throw new NotFoundException({
        message: `Reservation with name=${name} not found`
      });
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
  public async createReservation(
    data: BackendReservationCreationData,
    headers: Record<string, string>
  ) {
    const bookingRules =
      await this.bookingRulesService.getBookingRules(headers);

    const allPendingVisits = (
      await this.getAllPendingReservations(data)
    ).flatMap((reservation) => reservation.visits);

    const {
      bookerEmail,
      address,
      contactDetails,
      visitParts: firstVisitParts,
      services,
      extraInfo
    } = data;

    // check reservation end date if present
    if (!firstVisitParts.at(-1)!.endDate) {
      throw new BadRequestException('End date is required');
    }

    const booker = await this.prisma.client.findUnique({
      where: { email: bookerEmail }
    });

    const selectedFrequency = await this.prisma.frequency.findUnique({
      where: { id: data.frequency }
    });

    if (!selectedFrequency) {
      throw new BadRequestException({
        message: `Error when creating new reservation: Provided frequency with id=${data.frequency} not found`
      });
    }

    const { firstName: bookerFirstName, lastName: bookerLastName } =
      contactDetails;

    const newVisits = prepareVisits(
      data,
      selectedFrequency,
      services,
      bookingRules
    );

    const conflicts = checkReservationConflict(
      newVisits,
      allPendingVisits,
      firstVisitParts.map(({ employeeId }) => employeeId)
    );

    if (conflicts.length > 0) {
      throw new ConflictException(
        'Cannot create reservation because of conflicting dates with other reservations'
      );
    }

    // get the reservation with the highest id to generate reservation name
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
        frequency: {
          connect: {
            id: data.frequency
          }
        },
        frequencyDiscount: selectedFrequency.discountPercentage,
        stripeCouponId: selectedFrequency.stripeCouponId,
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
            },
            payment: {
              create: {
                ...visit.payment,
                servicePayments: {
                  connect: visit.payment.servicePayments
                    .filter((id) => !!id)
                    .map((id) => ({ id }))
                },
                serviceExtraRequirementPayments: {
                  connect: visit.payment.serviceExtraRequirementPayments
                    .filter((id) => !!id)
                    .map((id) => ({ id }))
                }
              }
            },
            visitExtraRequirements: {
              create: data.serviceExtraRequirements.map(
                (serviceExtraRequirement) => ({
                  name: serviceExtraRequirement.name,
                  price: serviceExtraRequirement.price
                })
              )
            }
          }))
        },
        address: address
          ? {
              create: address
            }
          : undefined,
        client: {
          connectOrCreate: {
            where: {
              id: booker?.id,
              email: bookerEmail
            },
            create: {
              email: bookerEmail,
              firstName: bookerFirstName,
              lastName: bookerLastName
            }
          }
        },
        services: {
          createMany: {
            data: services.map((service) => ({
              serviceId: service.serviceId,
              isMainServiceForReservation: service.isMainServiceForReservation
            }))
          }
        }
      },
      include: {
        visits: visitWithVisitPartWithEmployeeAndService,
        client: selectClientWithCompany,
        services: serviceInclude,
        frequency: true
      }
    });

    const {
      visits,
      client: clientData,
      ...createdReservationData
    } = createdReservation;

    const company = await this.companyService.getCompanyFromHeaders(headers);

    this.eventEmitter.emit(
      reservationEvent.created,
      new ReservationCreatedEvent(
        createdReservation.name,
        createdReservation.frequency,
        visits,
        {
          ...clientData,
          ...contactDetails
        },
        company
      )
    );

    return {
      ...createdReservationData,
      visits,
      services: flattenNestedReservationServices(
        createdReservationData.services
      )
    };
  }

  public async cancelReservation(
    name: Reservation['name'],
    headers: Record<string, string>
  ) {
    const bookingRules =
      await this.bookingRulesService.getBookingRules(headers);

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
        visitParts: visitPartWithEmployeeAndService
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

    const canceledReservation = await this.prisma.reservation.update({
      where: { name },
      data: {
        visits: {
          update: oldReservation.visits.map((visit) => ({
            where: { id: visit.id },
            data: {
              // detergentsCost: 0,
              canDateBeChanged: false,
              visitParts: {
                updateMany: visit.visitParts.map((visitPart) => ({
                  where: { id: { in: visitPartsAfterNow } },
                  data: {
                    status: Status.CANCELLED,
                    cost: calculateVisitPartCancellationCost(
                      visitPart,
                      bookingRules
                    )
                  }
                }))
              }
            }
          }))
        }
      },
      ...includeFullReservationDetails
    });

    if (!canceledReservation) {
      throw new NotFoundException({
        message: `Reservation with name=${name} not found`
      });
    }

    const { client: clientData, ...canceledReservationData } =
      canceledReservation;

    const companyData =
      await this.companyService.getCompanyFromHeaders(headers);

    this.eventEmitter.emit(
      reservationEvent.cancelled,
      new ReservationCancelledEvent(
        canceledReservation.client,
        { client: clientData, ...canceledReservationData },
        companyData
      )
    );

    return {
      ...canceledReservationData,
      visits: canceledReservation.visits,
      services: flattenNestedReservationServices(canceledReservation.services)
    };
  }

  public async confirmReservation(
    reservationName: Reservation['name'],
    employeeId: Employee['id'],
    headers: Record<string, string>
  ) {
    await this.prisma.visitPart.updateMany({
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

    const { client: clientData, ...reservationData } = reservation;

    const companyData =
      await this.companyService.getCompanyFromHeaders(headers);

    this.eventEmitter.emit(
      reservationEvent.confirmed,
      new ReservationConfirmedEvent(
        reservation.client,
        { client: clientData, ...reservationData },
        companyData
      )
    );

    return reservation;
  }
}
