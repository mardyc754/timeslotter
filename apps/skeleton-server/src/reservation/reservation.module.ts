import { EmailService } from '@/email/email.service';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ReservationController } from './reservation.controller';
import { ReservationService } from './reservation.service';

@Module({
  imports: [PrismaModule],
  providers: [ReservationService, EmailService],
  controllers: [ReservationController]
})
export class ReservationModule {}
