import { Controller, Get } from '@nestjs/common';

import { ThemePaletteService } from './theme-palette.service';

@Controller('theme-palettes')
export class ThemePaletteController {
  constructor(private readonly themePaletteService: ThemePaletteService) {}

  @Get()
  async getAllThemePalettes() {
    return this.themePaletteService.getAllThemePalettes();
  }
}
