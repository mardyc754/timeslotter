import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { NotificationEvent } from '@timeslotter/db-admin';

@Injectable()
export class ReservationAppEmailNotificationService {
  constructor(private prisma: PrismaService) {}

  async getEmailNotificationByTenantIdAndNotificationEventName(
    tenantId: string,
    notificationEventName: NotificationEvent['name']
  ) {
    const emailNotification = await this.prisma.emailNotification.findFirst({
      where: {
        company: {
          subdomain: tenantId
        },
        notificationEvent: {
          name: notificationEventName
        }
      }
    });

    return emailNotification;
  }
}
