import { PrismaClientExceptionFilter } from '@/prisma/prisma-client-exception.filter';
import { PrismaService } from '@/prisma/prisma.service';
import { ReservationAppDatabaseService } from '@/tenancy/reservation-app-database/reservation-app-database.service';
import { Injectable, Logger, UseFilters } from '@nestjs/common';
import { Company, DatabaseConfig } from '@timeslotter/db-admin';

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
    const { data: dbUrl } =
      await this.reservationAppDatabaseService.createReservationAppDatabase(
        subdomain
      );

    databaseConfigId = await this.createDatabaseConfig(subdomain, dbUrl);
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

  private async createDatabaseConfig(tenantId: string, dbUrl: string) {
    const databaseConfig = await this.prisma.databaseConfig.create({
      data: {
        databaseUrl: dbUrl,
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
