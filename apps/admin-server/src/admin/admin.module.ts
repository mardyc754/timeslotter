import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';
import { CompanyModule } from './company/company.module';
import { ManagerModule } from './manager/manager.module';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';
import { ThemePaletteModule } from './theme-palette/theme-palette.module';

@Module({
  imports: [
    AuthModule,
    CompanyModule,
    ThemePaletteModule,
    PaymentModule,
    ManagerModule,
    NotificationModule
  ]
})
export class AdminModule {}
