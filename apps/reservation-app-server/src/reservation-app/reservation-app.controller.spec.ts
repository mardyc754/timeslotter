import { Test, TestingModule } from '@nestjs/testing';

import { ReservationAppController } from './reservation-app.controller';

describe('ReservationAppController', () => {
  let controller: ReservationAppController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReservationAppController]
    }).compile();

    controller = module.get<ReservationAppController>(ReservationAppController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
