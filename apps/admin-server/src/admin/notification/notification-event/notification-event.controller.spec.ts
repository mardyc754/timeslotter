import { Test, TestingModule } from '@nestjs/testing';

import { NotificationEventController } from './notification-event.controller';

describe('LookupTableController', () => {
  let controller: NotificationEventController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationEventController]
    }).compile();

    controller = module.get<NotificationEventController>(
      NotificationEventController
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
