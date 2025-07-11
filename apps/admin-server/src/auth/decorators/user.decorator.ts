import { ExecutionContext, createParamDecorator } from '@nestjs/common';

import { JwtPayload } from '../types';

export const User = createParamDecorator(
  (data: keyof JwtPayload, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user[data] || request.user; // Return the specific user property or the entire user object
  }
);
