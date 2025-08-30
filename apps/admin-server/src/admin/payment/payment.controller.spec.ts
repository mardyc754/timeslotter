import { Test, TestingModule } from '@nestjs/testing';

import { StripeGatewayConfigController } from './stripe-gateway-config.controller';

describe('PaymentController', () => {
  let controller: StripeGatewayConfigController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StripeGatewayConfigController]
    }).compile();

    controller = module.get<StripeGatewayConfigController>(
      StripeGatewayConfigController
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
