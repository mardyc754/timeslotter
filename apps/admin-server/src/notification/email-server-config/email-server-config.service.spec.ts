import { Test, TestingModule } from '@nestjs/testing';

import { EmailServerConfigService } from './email-server-config.service';

describe('EmailServerConfigService', () => {
  let service: EmailServerConfigService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmailServerConfigService]
    }).compile();

    service = module.get<EmailServerConfigService>(EmailServerConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
