import { StripeProductService } from '@/admin/stripe-product.service';
import { AdminApiModule } from '@/external-api/admin-api/admin-api.module';
import { MainPrismaModule } from '@/prisma/main-prisma.module';
import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { AdminEmployeeService } from './admin-employee.service';
import { AdminFrequencyService } from './admin-frequency.service';
import { AdminJwtModule } from './admin-jwt/admin-jwt.module';
import { AdminReservationAppDatabaseService } from './admin-reservation-app-database.service';
import { AdminServiceExtraRequirementsService } from './admin-service-extra-requirements.service';
import { AdminServiceService } from './admin-service.service';
import { AdminVisitPartService } from './admin-visit-part.service';
import { AdminController } from './admin.controller';
import { DatabaseController } from './database.controller';
import { StripeConnectionService } from './stripe-connection.service';
import { StripeCouponService } from './stripe-coupon.service';
import { StripeService } from './stripe.service';

@Module({
  imports: [
    CompanyModule,
    PrismaModule,
    AdminJwtModule,
    AdminApiModule,
    MainPrismaModule
  ],
  providers: [
    StripeConnectionService,
    StripeProductService,
    AdminServiceService,
    AdminEmployeeService,
    AdminVisitPartService,
    StripeService,
    AdminServiceExtraRequirementsService,
    AdminFrequencyService,
    StripeCouponService,
    AdminReservationAppDatabaseService
  ],
  controllers: [AdminController, DatabaseController]
})
export class AdminModule {}
