import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { ThemePaletteController } from './theme-palette.controller';
import { ThemePaletteService } from './theme-palette.service';

@Module({
  imports: [PrismaModule],
  controllers: [ThemePaletteController],
  providers: [ThemePaletteService]
})
export class ThemePaletteModule {}
