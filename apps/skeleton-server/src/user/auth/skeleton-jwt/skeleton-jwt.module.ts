import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('SKELETON_JWT_SECRET')
      }),
      inject: [ConfigService]
    })
  ],
  providers: [
    {
      provide: 'SKELETON_JWT',
      useExisting: JwtService
    }
  ],
  exports: ['SKELETON_JWT']
})
export class SkeletonJwtModule {}
