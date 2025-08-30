import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ThemePaletteService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllThemePalettes() {
    return await this.prisma.themePalette.findMany();
  }
}
