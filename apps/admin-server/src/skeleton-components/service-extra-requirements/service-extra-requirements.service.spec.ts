import { Test, TestingModule } from '@nestjs/testing';

import { ServiceExtraRequirementsService } from './service-extra-requirements.service';

describe('ServiceExtraRequirementsService', () => {
  let service: ServiceExtraRequirementsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ServiceExtraRequirementsService]
    }).compile();

    service = module.get<ServiceExtraRequirementsService>(
      ServiceExtraRequirementsService
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
