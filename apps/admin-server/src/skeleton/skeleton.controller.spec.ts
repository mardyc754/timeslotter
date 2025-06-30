import { Test, TestingModule } from '@nestjs/testing';
import { SkeletonController } from './skeleton.controller';

describe('SkeletonController', () => {
  let controller: SkeletonController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SkeletonController],
    }).compile();

    controller = module.get<SkeletonController>(SkeletonController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
