import { Test, TestingModule } from '@nestjs/testing';

import { VisitPartController } from './visit-part.controller';

describe('VisitPartController', () => {
  let controller: VisitPartController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VisitPartController]
    }).compile();

    controller = module.get<VisitPartController>(VisitPartController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
