import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('RESERVATION_APP_JWT_SECRET')
      }),
      inject: [ConfigService]
    })
  ],
  providers: [
    {
      provide: 'RESERVATION_APP_JWT',
      useExisting: JwtService
    }
  ],
  exports: ['RESERVATION_APP_JWT']
})
export class ReservationAppJwtModule {}
