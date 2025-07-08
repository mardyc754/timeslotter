import { AdminApiModule } from '@/admin-api/admin-api.module';
import { StripeProductService } from '@/admin/stripe-product.service';
import { CompanyModule } from '@/company/company.module';
import { PaymentModule } from '@/payment/payment.module';
import { TenantModule } from '@/tenant/tenant.module';
import { AdminJwtModule } from '@/user/auth/admin-jwt/admin-jwt.module';
import { Module } from '@nestjs/common';

import { AdminDatabaseInterceptor } from './admin-database-info.interceptor';
import { AdminEmployeeService } from './admin-employee.service';
import { AdminServiceService } from './admin-service.service';
import { AdminVisitPartService } from './admin-visit-part.service';
import { AdminController } from './admin.controller';
import { EmailNotificationConfigService } from './email-notification-config.service';
import { LookupTableService } from './lookup-table.service';
import { SmsNotificationConfigService } from './sms-notification-config.service';
import { StripeServiceConnectionService } from './stripe-service-connection.service';
import { StripeService } from './stripe.service';

@Module({
  imports: [
    PaymentModule,
    CompanyModule,
    TenantModule,
    AdminJwtModule,
    AdminApiModule
  ],
  providers: [
    AdminDatabaseInterceptor,
    EmailNotificationConfigService,
    LookupTableService,
    SmsNotificationConfigService,
    StripeServiceConnectionService,
    StripeProductService,
    AdminServiceService,
    AdminEmployeeService,
    AdminVisitPartService,
    StripeService
  ],
  controllers: [AdminController]
})
export class AdminModule {}
