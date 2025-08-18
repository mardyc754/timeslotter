import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class ThemePaletteService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllThemePalettes() {
    return await this.prisma.themePalette.findMany();
  }
}
