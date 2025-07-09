import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class CompanyGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const tenantId = req.headers['x-tenant-id'] as string;

    const company = await this.prisma.company.findFirst({
      where: {
        subdomain: tenantId
      },
      select: {
        id: true
      }
    });

    return !!company?.id;
  }
}
