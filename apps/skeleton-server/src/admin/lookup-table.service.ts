import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable, Logger } from '@nestjs/common';
import { FrequencyValue } from '@prisma/client';

@Injectable()
export class LookupTableService {
  private readonly logger = new Logger(LookupTableService.name);

  constructor(private readonly prisma: DynamicDbService) {}

  private async createFrequencies(subdomain: string) {
    const prisma = await this.prisma.getClient(subdomain);

    const existingFrequencies = await prisma.frequency.findMany();

    if (existingFrequencies.length > 0) {
      this.logger.verbose(
        'Frequency lookup table already filled out, skipping creation.'
      );
      return existingFrequencies;
    }

    return await prisma.frequency.createMany({
      data: [
        {
          name: 'Once',
          value: FrequencyValue.ONCE
        },
        {
          name: 'Once a week',
          value: FrequencyValue.ONCE_A_WEEK
        },
        {
          name: 'Every 2 weeks',
          value: FrequencyValue.EVERY_TWO_WEEKS
        },
        {
          name: 'Once a month',
          value: FrequencyValue.ONCE_A_MONTH
        }
      ]
    });
  }

  private async createNotificationEvents(subdomain: string) {
    const prisma = await this.prisma.getClient(subdomain);

    const existingEvents = await prisma.notificationEvent.findMany();

    if (existingEvents.length > 0) {
      this.logger.verbose(
        'Notification events already exist, skipping creation.'
      );
      return existingEvents;
    }

    return await prisma.notificationEvent.createMany({
      data: [
        {
          name: 'Reservation created'
        },
        {
          name: 'Reservation paid'
        },
        {
          name: 'Reservation confirmed'
        },
        {
          name: 'Reservation cancelled'
        },
        {
          name: 'Visit status changed'
        },
        {
          name: 'Visit paid'
        },
        {
          name: 'Visit data changed'
        },
        {
          name: 'Visit cancelled'
        },
        {
          name: 'Visit part cancelled'
        }
      ]
    });
  }

  public async getAllNotificationEvents(subdomain: string) {
    const prisma = await this.prisma.getClient(subdomain);

    return await prisma.notificationEvent.findMany();
  }

  public async fillLookupTablesWithData(subdomain: string) {
    this.logger.verbose(`Creating lookup tables for subdomain: ${subdomain}`);

    const createdFrequencies = await this.createFrequencies(subdomain);
    const createdNotificationEvents =
      await this.createNotificationEvents(subdomain);

    this.logger.verbose(`Lookup tables created for subdomain: ${subdomain}`);

    return {
      frequencies: createdFrequencies,
      notificationEvents: createdNotificationEvents
    };
  }
}
