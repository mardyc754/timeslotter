import { Test, TestingModule } from '@nestjs/testing';
import { DynamicDbService } from './dynamic-db.service';

describe('DynamicDbService', () => {
  let service: DynamicDbService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DynamicDbService],
    }).compile();

    service = module.get<DynamicDbService>(DynamicDbService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
