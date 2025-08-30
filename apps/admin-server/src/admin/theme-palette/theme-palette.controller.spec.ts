import { Test, TestingModule } from '@nestjs/testing';

import { ThemePaletteController } from './theme-palette.controller';

describe('ThemePaletteController', () => {
  let controller: ThemePaletteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ThemePaletteController]
    }).compile();

    controller = module.get<ThemePaletteController>(ThemePaletteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
