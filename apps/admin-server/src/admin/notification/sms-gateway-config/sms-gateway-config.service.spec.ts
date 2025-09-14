import { Test, TestingModule } from '@nestjs/testing';

import { SmsGatewayConfigService } from './sms-gateway-config.service';

describe('SmsGatewayConfigService', () => {
  let service: SmsGatewayConfigService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SmsGatewayConfigService]
    }).compile();

    service = module.get<SmsGatewayConfigService>(SmsGatewayConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
