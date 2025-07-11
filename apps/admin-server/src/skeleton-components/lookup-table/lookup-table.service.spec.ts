import { Test, TestingModule } from '@nestjs/testing';

import { LookupTableService } from './lookup-table.service';

describe('LookupTableService', () => {
  let service: LookupTableService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LookupTableService]
    }).compile();

    service = module.get<LookupTableService>(LookupTableService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
