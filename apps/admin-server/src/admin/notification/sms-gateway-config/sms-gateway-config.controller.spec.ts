import { Test, TestingModule } from '@nestjs/testing';

import { SmsGatewayConfigController } from './sms-gateway-config.controller';

describe('SmsGatewayConfigController', () => {
  let controller: SmsGatewayConfigController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SmsGatewayConfigController]
    }).compile();

    controller = module.get<SmsGatewayConfigController>(
      SmsGatewayConfigController
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
