import { PrismaClientExceptionFilter } from '@/prisma/prisma-client-exception.filter';
import { PrismaService } from '@/prisma/prisma.service';
import { ReservationAppDatabaseService } from '@/tenancy/reservation-app-database/reservation-app-database.service';
import { Injectable, Logger, UseFilters } from '@nestjs/common';
import { encrypt } from '@timeslotter/cryptography';
import { Company, DatabaseConfig } from '@timeslotter/db-admin';

// import { Client } from 'pg';

@UseFilters(PrismaClientExceptionFilter)
@Injectable()
export class DatabaseConfigService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reservationAppDatabaseService: ReservationAppDatabaseService
  ) {}

  private logger = new Logger(ReservationAppDatabaseService.name);

  async createReservationAppDatabase(subdomain: Company['subdomain']) {
    const dbName = `tenant_${subdomain}`;

    let databaseConfigId: DatabaseConfig['id'] | undefined =
      await this.getDatabaseConfig(dbName);
    if (databaseConfigId) {
      this.logger.log(
        `Database config already exists with ID: ${databaseConfigId}, skipping creation.`
      );
      return databaseConfigId;
    }
    await this.reservationAppDatabaseService.createReservationAppDatabase(
      subdomain
    );

    databaseConfigId = await this.createDatabaseConfig(subdomain);
    return databaseConfigId;
  }

  private async getDatabaseConfig(tenantId: string) {
    const config = await this.prisma.databaseConfig.findFirst({
      where: {
        company: {
          subdomain: tenantId
        }
      }
    });

    return config?.id;
  }

  private async createDatabaseConfig(tenantId: string) {
    const user = process.env.SKELETON_DATABASE_USER;
    const host = process.env.SKELETON_DATABASE_HOST;
    const password = process.env.SKELETON_DATABASE_PASSWORD;
    const port = parseInt(process.env.SKELETON_DATABASE_PORT || '5432', 10);
    const dbUrl = `postgresql://${user}:${password}@${host}:${port}/tenant_${tenantId}`;

    const databaseConfig = await this.prisma.databaseConfig.create({
      data: {
        databaseUrl: encrypt(dbUrl),
        company: {
          connect: {
            subdomain: tenantId
          }
        }
      }
    });

    this.logger.log(`Database config created with ID: ${databaseConfig.id}`);

    return databaseConfig.id;
  }
}
