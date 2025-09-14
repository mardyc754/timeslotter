import { CompanyModule } from '@/tenancy/company/company.module';
import { Module } from '@nestjs/common';

import { ClientModule } from '../client/client.module';
import { EmployeeModule } from '../employee/employee.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ReservationAppJwtModule } from './reservation-app-jwt/reservation-app-jwt.module';
import { AdminJwtStrategy } from './strategies/admin-jwt.strategy';
import { GoogleStrategy } from './strategies/google.strategy';
import { ReservationAppJwtStrategy } from './strategies/reservation-app-jwt.strategy';

@Module({
  imports: [
    ClientModule,
    EmployeeModule,
    ReservationAppJwtModule,
    CompanyModule
  ],
  exports: [AuthService],
  controllers: [AuthController],
  providers: [
    GoogleStrategy,
    AuthService,
    ReservationAppJwtStrategy,
    AdminJwtStrategy
  ]
})
export class AuthModule {}
