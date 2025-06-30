import { CompanyModule } from '@/company/company.module';
import { PaymentModule } from '@/payment/payment.module';
import { StripeProductService } from '@/service/stripe-product.service';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { AdminEmployeeService } from './admin-employee.service';
import { AdminServiceService } from './admin-service.service';
import { AdminVisitPartService } from './admin-visit-part.service';
import { AdminController } from './admin.controller';
import { EmailNotificationConfigService } from './email-notification-config.service';
import { NotificationEventService } from './notification-event.service';
import { SmsNotificationConfigService } from './sms-notification-config.service';
import { StripeServiceConnectionService } from './stripe-service-connection.service';

@Module({
  imports: [PrismaModule, PaymentModule, CompanyModule],
  providers: [
    EmailNotificationConfigService,
    NotificationEventService,
    SmsNotificationConfigService,
    StripeServiceConnectionService,
    StripeProductService,
    AdminServiceService,
    AdminEmployeeService,
    AdminVisitPartService
  ],
  controllers: [AdminController]
})
export class AdminModule {}
