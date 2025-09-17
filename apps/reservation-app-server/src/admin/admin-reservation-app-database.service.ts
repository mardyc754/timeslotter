import { MainPrismaService } from '@/prisma/main-prisma.service';
import { Injectable, Logger } from '@nestjs/common';
import { encrypt } from '@timeslotter/cryptography';
import { execSync } from 'child_process';

function createRervationAppUrl(dbName: string) {
  return `postgresql://${process.env.RESERVATION_APP_DATABASE_USER}:${process.env.RESERVATION_APP_DATABASE_PASSWORD}@${process.env.RESERVATION_APP_DATABASE_HOST}:${process.env.RESERVATION_APP_DATABASE_PORT}/tenant_${dbName}${process.env.NODE_ENV === 'production' && process.env.GCP_RESERVATION_APP_CONNECTION_NAME ? `?host=/cloudsql/${process.env.GCP_RESERVATION_APP_CONNECTION_NAME}` : ''}`;
}
@Injectable()
export class AdminReservationAppDatabaseService {
  constructor(private readonly prisma: MainPrismaService) {}

  private logger = new Logger(AdminReservationAppDatabaseService.name);

  async createReservationAppDatabase(subdomain: string) {
    const dbName = `tenant_${subdomain}`;

    const result = await this.prisma.$executeRawUnsafe(
      `CREATE DATABASE "${dbName}";`
    );

    this.logger.log('Database creation result:', result);

    const dbUrl = createRervationAppUrl(dbName);
    this.runPrismaMigrations(dbUrl);
    this.seedData(dbUrl);

    return encrypt(dbUrl);
  }

  private runPrismaMigrations(dbUrl: string) {
    this.logger.log('Running Prisma migrations for database:', dbUrl);
    const command = `npx prisma migrate deploy --schema=./node_modules/@timeslotter/db-reservation-app/prisma/schema.prisma`;

    try {
      const statusOutput = execSync(command, {
        env: {
          ...process.env,
          RESERVATION_APP_DATABASE_URL: dbUrl
        }
        // stdio: 'inherit'
      });

      this.logger.log(`Migrations status: ${statusOutput.toString()}`);

      if (
        statusOutput.includes(
          'There are 1 or more migrations that have not yet been applied'
        )
      ) {
        const deployOutput = execSync(command).toString();
        this.logger.log(deployOutput);
        this.logger.log('Migrations applied successfully.');
      } else {
        this.logger.log('No pending migrations.');
      }
    } catch (error) {
      console.error('Error applying migrations:', error);
      this.logger.error(error);
    }
  }

  private seedData(dbUrl: string) {
    console.log('Seeding data for database:', dbUrl);

    // TODO: we need to give here the path to the schema.prisma file of the RESERVATION_APP database that is stored in the separate package
    // maybe there is better way to handle this?
    // const command = `pnpm prisma db seed --schema=./node_modules/@timeslotter/db-reservation-app/prisma/schema.prisma`;
    const command = `npx prisma db seed --schema=./prisma/schema.prisma`;

    try {
      const statusOutput = execSync(command, {
        // TODO: maybe handle it by command from RESERVATION_APP-db
        cwd: './node_modules/@timeslotter/db-reservation-app',
        env: {
          ...process.env,
          RESERVATION_APP_DATABASE_URL: dbUrl
        }
      });

      this.logger.log(`Seeding data status: ${statusOutput.toString()}`);
    } catch (error) {
      this.logger.error('Error when seeding data:', error);
    }
  }
}
