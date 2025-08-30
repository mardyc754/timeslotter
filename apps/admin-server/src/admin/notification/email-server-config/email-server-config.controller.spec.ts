import { Test, TestingModule } from '@nestjs/testing';

import { EmailServerConfigController } from './email-server-config.controller';

describe('EmailServerConfigController', () => {
  let controller: EmailServerConfigController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmailServerConfigController]
    }).compile();

    controller = module.get<EmailServerConfigController>(
      EmailServerConfigController
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
