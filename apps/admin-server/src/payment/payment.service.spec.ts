import { Test, TestingModule } from '@nestjs/testing';

import { StripeServiceConnectionService } from './stripe-service-connection.service';

describe('PaymentService', () => {
  let service: StripeServiceConnectionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StripeServiceConnectionService]
    }).compile();

    service = module.get<StripeServiceConnectionService>(
      StripeServiceConnectionService
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
