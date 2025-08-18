import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import {
  AuthType,
  Client,
  PrismaClient,
  Status
} from '@timeslotter/skeleton-db';
import {
  ChangeUserData,
  GoogleUser,
  RegistrationData
} from '@timeslotter/validation-schemas/forms/auth';
import type { SetOptional } from 'type-fest';

import { prismaExclude } from '@/lib/prismaExclude';

import {
  includeFullPaymentData,
  reservationWithGivenStatuses,
  serviceInclude,
  visitPartWithEmployee
} from '@/common/prismaQuery';

import { flattenNestedReservationServices } from '@/utils/visits';

@Injectable()
export class ClientService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  public async createClient(
    data: SetOptional<
      RegistrationData,
      'password' | 'firstName' | 'lastName' | 'confirmPassword'
    >
  ) {
    {
      return await this.prisma.client.upsert({
        where: { email: data.email },
        update: {
          ...data
        },
        create: {
          ...data,
          authType: AuthType.LOCAL
        }
      });
    }
  }

  public async createOAuthClient(
    data: Pick<GoogleUser, 'email' | 'firstName' | 'lastName'>
  ) {
    {
      return await this.prisma.client.upsert({
        where: { email: data.email },
        update: {
          ...data
        },
        create: {
          ...data,
          authType: AuthType.GOOGLE,
          oauthId: `GOOGLE_${data.email}`
        }
      });
    }
  }

  public async getClientByEmail(email: Client['email']) {
    return await this.prisma.client.findUnique({
      where: { email }
    });
  }

  public async getClientById(id: Client['id']) {
    return await this.prisma.client.findUnique({
      where: { id }
    });
  }

  public async getAllClients() {
    return await this.prisma.client.findMany();
  }

  public async getClientReservations(clientId: Client['id'], status?: Status) {
    const clientData = await this.prisma.client.findUnique({
      where: { id: clientId },
      select: {
        reservations: {
          where: {
            ...reservationWithGivenStatuses(status ? [status] : [])
          },
          include: {
            visits: {
              include: {
                payment: includeFullPaymentData,
                visitParts: visitPartWithEmployee,
                visitExtraRequirements: true
              }
            },
            services: serviceInclude,
            address: true,
            frequency: true
          }
        }
      }
    });

    return (
      clientData?.reservations.map((reservation) => ({
        ...reservation,
        visits: reservation.visits,
        services: flattenNestedReservationServices(reservation.services)
      })) ?? null
    );
  }

  public async changeClientData(
    clientId: Client['id'],
    userData: ChangeUserData
  ) {
    try {
      const updatedClient = await this.prisma.client.update({
        where: { id: clientId },
        data: {
          ...userData
        },
        select: {
          ...prismaExclude('Client', ['password'])
        }
      });

      return updatedClient;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      return null;
    }
  }
}
