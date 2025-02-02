import { Test, TestingModule } from '@nestjs/testing';

import { VisitPartService } from './visit-part.service';

describe('VisitPartService', () => {
  let service: VisitPartService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VisitPartService]
    }).compile();

    service = module.get<VisitPartService>(VisitPartService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
