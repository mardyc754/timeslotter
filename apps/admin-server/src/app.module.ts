import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CompanyModule } from './company/company.module';
import { ServiceModule } from './service/service.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [PrismaModule, ServiceModule, CompanyModule, UserModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
