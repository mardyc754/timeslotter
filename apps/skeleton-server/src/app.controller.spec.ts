import { Test, TestingModule } from '@nestjs/testing';

import { SkeletonController } from './app.controller';
import { SkeletonService } from './app.service';

describe('SkeletonController', () => {
  let skeletonController: SkeletonController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [SkeletonController],
      providers: [SkeletonService]
    }).compile();

    skeletonController = app.get<SkeletonController>(SkeletonController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(skeletonController.getHello()).toBe('Hello World!');
    });
  });
});
