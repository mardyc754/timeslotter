import { ADMIN_PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { FrequencyValue, PrismaClient } from '@prisma/client';

@Injectable()
export class LookupTableService {
  private readonly logger = new Logger(LookupTableService.name);

  constructor(
    @Inject(ADMIN_PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  private async createFrequencies() {
    const existingFrequencies = await this.prisma.frequency.findMany();

    if (existingFrequencies.length > 0) {
      this.logger.verbose(
        'Frequency lookup table already filled out, skipping creation.'
      );
      return existingFrequencies;
    }

    return await this.prisma.frequency.createMany({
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

  private async createNotificationEvents() {
    const existingEvents = await this.prisma.notificationEvent.findMany();

    if (existingEvents.length > 0) {
      this.logger.verbose(
        'Notification events already exist, skipping creation.'
      );
      return existingEvents;
    }

    return await this.prisma.notificationEvent.createMany({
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

  public async getAllNotificationEvents() {
    return await this.prisma.notificationEvent.findMany();
  }

  public async fillLookupTablesWithData() {
    this.logger.verbose(`Creating lookup tables`);

    const createdFrequencies = await this.createFrequencies();
    const createdNotificationEvents = await this.createNotificationEvents();

    this.logger.verbose(`Lookup tables created`);

    return {
      frequencies: createdFrequencies,
      notificationEvents: createdNotificationEvents
    };
  }
}
