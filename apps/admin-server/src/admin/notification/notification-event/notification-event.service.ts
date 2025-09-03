import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationEventService {
  constructor(private readonly prisma: PrismaService) {}

  public async getAllNotificationEvents() {
    return await this.prisma.notificationEvent.findMany();
  }
}
