import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServiceModule } from './service/service.module';

@Module({
  imports: [PrismaModule, ServiceModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
