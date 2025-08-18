import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { encrypt } from '@timeslotter/cryptography';
import { type EmailServerData } from '@timeslotter/validation-schemas/forms/email';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class EmailServerConfigService {
  constructor(private prisma: PrismaService) {}

  public async createOrUpdateEmailServerConfig(
    id: Company['id'],
    data: EmailServerData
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
