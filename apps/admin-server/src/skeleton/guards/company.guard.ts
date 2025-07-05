import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class CompanyGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const origin = req.headers['x-subdomain'] as string;

    const subdomain = origin?.split('.')[0];

    const company = await this.prisma.company.findFirst({
      where: {
        subdomain: subdomain
      },
      select: {
        id: true
      }
    });

    return !!company?.id;
  }
}
