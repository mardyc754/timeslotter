import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { encrypt } from '@timeslotter/cryptography';
import { Company } from '@timeslotter/db-admin';
import { type EmailServerData } from '@timeslotter/validation-schemas/forms/email';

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

  public async deleteEmailServerConfig(id: Company['id']) {
    return await this.prisma.emailServerConfig.delete({
      where: { companyId: id }
    });
  }
}
