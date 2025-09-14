import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { NotificationEvent } from '@timeslotter/db-admin';

@Injectable()
export class ReservationAppSmsNotificationService {
  constructor(private prisma: PrismaService) {}

  async getSmsNotificationByTenantIdAndNotificationEventName(
    tenantId: string,
    notificationEventName: NotificationEvent['name']
  ) {
    const smsNotification = await this.prisma.smsNotification.findFirst({
      where: {
        company: {
          subdomain: tenantId
        },
        notificationEvent: {
          name: notificationEventName
        }
      }
    });

    return smsNotification;
  }
}
