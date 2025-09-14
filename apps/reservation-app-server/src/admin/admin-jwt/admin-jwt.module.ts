import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';

export const ADMIN_JWT = 'ADMIN_JWT';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('ADMIN_JWT_SECRET')
      }),
      inject: [ConfigService]
    })
  ],
  providers: [
    {
      provide: ADMIN_JWT,
      useExisting: JwtService
    }
  ],
  exports: [ADMIN_JWT]
})
export class AdminJwtModule {}
