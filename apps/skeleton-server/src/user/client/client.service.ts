import { Injectable } from '@nestjs/common';
import { AuthType, Client, Status } from '@prisma/client';
import type { SetOptional } from 'type-fest';

import { prismaExclude } from '@/lib/prismaExclude';

import { PrismaService } from '@/common/prisma.service';
import {
  reservationWithGivenStatuses,
  serviceInclude,
  visitPartWithEmployee
} from '@/common/prismaQuery';

import { RegisterData } from '@/schemas/auth';
import { GoogleUser } from '@/schemas/auth';
import { UserUpdateData } from '@/schemas/common';

import { flattenNestedReservationServices } from '@/utils/visits';

@Injectable()
export class ClientService {
  constructor(private prisma: PrismaService) {}

  public async createClient(data: SetOptional<RegisterData, 'password'>) {
    {
      return await this.prisma.client.upsert({
        where: { companyId_email: { companyId: 1, email: data.email } },
        update: {
          ...data
        },
        create: {
          ...data,
          authType: AuthType.LOCAL,
          companyId: 1
        }
      });
    }
  }

  public async createOAuthClient(
    data: Pick<GoogleUser, 'email' | 'firstName' | 'lastName'>
  ) {
    {
      return await this.prisma.client.upsert({
        where: { companyId_email: { companyId: 1, email: data.email } },
        update: {
          ...data
        },
        create: {
          ...data,
          authType: AuthType.GOOGLE,
          oauthId: `GOOGLE_${data.email}`,
          companyId: 1
        }
      });
    }
  }

  public async getClientByEmail(email: Client['email']) {
    return await this.prisma.client.findUnique({
      where: { companyId_email: { companyId: 1, email } }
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
                payment: true,
                visitParts: visitPartWithEmployee
              }
            },
            services: serviceInclude,
            address: true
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
    userData: UserUpdateData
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
    } catch (err) {
      return null;
    }
  }
}
