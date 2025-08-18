import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ThemePaletteController } from './theme-palette.controller';
import { ThemePaletteService } from './theme-palette.service';

@Module({
  imports: [PrismaModule],
  controllers: [ThemePaletteController],
  providers: [ThemePaletteService]
})
export class ThemePaletteModule {}
