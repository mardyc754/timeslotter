import { Test, TestingModule } from '@nestjs/testing';

import { FrequencyController } from './frequency.controller';

describe('FrequencyController', () => {
  let controller: FrequencyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FrequencyController]
    }).compile();

    controller = module.get<FrequencyController>(FrequencyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
