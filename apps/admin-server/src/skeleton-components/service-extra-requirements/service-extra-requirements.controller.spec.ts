import { Test, TestingModule } from '@nestjs/testing';

import { ServiceExtraRequirementsController } from './service-extra-requirements.controller';

describe('ServiceExtraRequirementsController', () => {
  let controller: ServiceExtraRequirementsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServiceExtraRequirementsController]
    }).compile();

    controller = module.get<ServiceExtraRequirementsController>(
      ServiceExtraRequirementsController
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
