import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { PrismaModule } from '@/common/prisma.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
// import { GoogleStrategy } from './strategies/google.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    PrismaModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('ADMIN_JWT_SECRET')
      }),
      inject: [ConfigService]
    })
  ],
  exports: [AuthService, JwtModule],
  controllers: [AuthController],
  providers: [
    // GoogleStrategy, // TODO: Uncomment when logging in with Google is implemented
    AuthService,
    JwtStrategy
  ]
})
export class AuthModule {}
