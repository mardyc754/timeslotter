import { Test, TestingModule } from '@nestjs/testing';

import { BookingRulesService } from './booking-rules.service';

describe('BookingRulesService', () => {
  let service: BookingRulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookingRulesService]
    }).compile();

    service = module.get<BookingRulesService>(BookingRulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
