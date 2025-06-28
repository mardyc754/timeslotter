import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class NotificationEventService {
  constructor(private readonly prisma: PrismaService) {}

  public async getAllNotificationEvents() {
    return await this.prisma.notificationEvent.findMany();
  }
}
