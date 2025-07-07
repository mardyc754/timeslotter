import { ExecutionContext, createParamDecorator } from '@nestjs/common';

export const Database = createParamDecorator(
  (data?: string, ctx?: ExecutionContext) => {
    const request = ctx?.switchToHttp().getRequest();
    return data ? request.database?.[data] : request.database;
  }
);
