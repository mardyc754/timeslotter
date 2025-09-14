import { Test, TestingModule } from '@nestjs/testing';

import { LookupTableController } from './lookup-table.controller';

describe('LookupTableController', () => {
  let controller: LookupTableController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LookupTableController]
    }).compile();

    controller = module.get<LookupTableController>(LookupTableController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
