import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { encrypt } from '@timeslotter/cryptography';

import { PrismaService } from '@/common/prisma.service';

import { EmailServerConfigUpsert } from '@/schemas/company';

@Injectable()
export class EmailServerConfigService {
  constructor(private prisma: PrismaService) {}

  public async createOrUpdateEmailServerConfig(
    id: Company['id'],
    data: EmailServerConfigUpsert
  ) {
    return await this.prisma.emailServerConfig.upsert({
      where: { companyId: id },
      create: {
        companyId: id,
        ...data,
        authPassword: encrypt(data.authPassword)
      },
      update: { ...data, authPassword: encrypt(data.authPassword) }
    });
  }
}
