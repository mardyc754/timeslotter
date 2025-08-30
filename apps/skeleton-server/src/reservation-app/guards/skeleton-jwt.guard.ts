import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class SkeletonJwtGuard extends AuthGuard('skeleton-jwt') {}
