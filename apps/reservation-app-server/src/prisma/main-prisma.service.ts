import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@timeslotter/db-reservation-app';

@Injectable()
export class MainPrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}
