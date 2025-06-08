import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationEventService {
  constructor(private readonly skeletonPrisma: DynamicDbService) {}

  public async getAllNotificationEvents() {
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.notificationEvent.findMany();
  }
}
