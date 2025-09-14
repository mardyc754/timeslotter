import { Controller, Get } from '@nestjs/common';

import { SkeletonService } from './app.service';

@Controller()
export class SkeletonController {
  constructor(private readonly skeletonService: SkeletonService) {}

  @Get()
  getHello(): string {
    return this.skeletonService.getHello();
  }
}
