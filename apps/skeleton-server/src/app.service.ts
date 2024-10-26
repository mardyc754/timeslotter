import { Injectable } from '@nestjs/common';

@Injectable()
export class SkeletonService {
  getHello(): string {
    return 'Hello World!';
  }
}
