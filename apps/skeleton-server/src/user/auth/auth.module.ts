import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ClientModule } from '../client/client.module';
import { EmployeeModule } from '../employee/employee.module';
import { AdminJwtModule } from './admin-jwt/admin-jwt.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { SkeletonJwtModule } from './skeleton-jwt/skeleton-jwt.module';
import { AdminJwtStrategy } from './strategies/admin-jwt.strategy';
import { GoogleStrategy } from './strategies/google.strategy';
import { SkeletonJwtStrategy } from './strategies/skeleton-jwt.strategy';

@Module({
  imports: [
    ClientModule,
    EmployeeModule,
    PrismaModule,
    SkeletonJwtModule,
    AdminJwtModule
  ],
  exports: [AuthService],
  controllers: [AuthController],
  providers: [
    GoogleStrategy,
    AuthService,
    SkeletonJwtStrategy,
    AdminJwtStrategy
  ]
})
export class AuthModule {}
