import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  public async getCompanyById(id: Company['id']) {
    return await this.prisma.company.findUnique({
      where: { id },
      include: { bookingRules: true }
    });
  }
}
