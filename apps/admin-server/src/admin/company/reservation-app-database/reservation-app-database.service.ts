import { PrismaClientExceptionFilter } from '@/prisma/prisma-client-exception.filter';
import { PrismaService } from '@/prisma/prisma.service';
import { Injectable, Logger, UseFilters } from '@nestjs/common';
import { encrypt } from '@timeslotter/cryptography';
import { Company } from '@timeslotter/db-admin';
import { execSync } from 'child_process';
import { Client } from 'pg';

@UseFilters(PrismaClientExceptionFilter)
@Injectable()
export class ReservationAppDatabaseService {
  constructor(private readonly prisma: PrismaService) {}

  private logger = new Logger(ReservationAppDatabaseService.name);

  async createReservationAppDatabase(
    subdomain: Company['subdomain'],
    companyId: Company['id']
  ) {
    const dbName = `tenant_${subdomain}`;

    const user = process.env.SKELETON_DATABASE_USER;
    const host = process.env.SKELETON_DATABASE_HOST;
    const password = process.env.SKELETON_DATABASE_PASSWORD;
    const port = parseInt(process.env.SKELETON_DATABASE_PORT || '5432', 10);
    const defaultDatabase = process.env.SKELETON_DATABASE_NAME || 'postgres';

    const client = new Client({
      user,
      host,
      password,
      port,
      // ssl: process.env.NODE_ENV === 'production',
      ssl: false,
      database: defaultDatabase
    });

    await client.connect();
    await client.query(`CREATE DATABASE "${dbName}"`);
    await client.end();

    // run migrations, to create the schema and tables for the new database
    this.runPrismaMigrations(dbName);

    const dbUrl = `postgresql://${user}:${password}@${host}:${port}/${dbName}${process.env.NODE_ENV === 'production' ? '?sslmode=require' : ''}`;

    const databaseConfigId = await this.createDatabaseConfig(dbUrl, companyId);

    this.seedData(dbName);

    return databaseConfigId;
  }

  public runPrismaMigrations(dbName: string) {
    const user = process.env.SKELETON_DATABASE_USER;
    const host = process.env.SKELETON_DATABASE_HOST;
    const password = process.env.SKELETON_DATABASE_PASSWORD;
    const port = parseInt(process.env.SKELETON_DATABASE_PORT || '5432', 10);

    const dbUrl = `postgresql://${user}:${password}@${host}:${port}/${dbName}${process.env.NODE_ENV === 'production' ? '?sslmode=require' : ''}`;

    console.log('Running Prisma migrations for database:', dbUrl);

    // TODO: we need to give here the path to the schema.prisma file of the skeleton database that is stored in the separate package
    // maybe there is better way to handle this?
    const command = `pnpm prisma migrate deploy --schema=./node_modules/@timeslotter/db-reservation-app/prisma/schema.prisma`;

    try {
      const statusOutput = execSync(command, {
        env: {
          ...process.env,
          SKELETON_DATABASE_URL: dbUrl
        }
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

  private async createDatabaseConfig(dbUrl: string, companyId: Company['id']) {
    const databaseConfig = await this.prisma.databaseConfig.create({
      data: {
        databaseUrl: encrypt(dbUrl),
        company: {
          connect: {
            id: companyId
          }
        }
      }
    });

    this.logger.log(`Database config created with ID: ${databaseConfig.id}`);

    return databaseConfig.id;
  }

  private seedData(dbName: string) {
    const user = process.env.SKELETON_DATABASE_USER;
    const host = process.env.SKELETON_DATABASE_HOST;
    const password = process.env.SKELETON_DATABASE_PASSWORD;
    const port = parseInt(process.env.SKELETON_DATABASE_PORT || '5432', 10);

    const dbUrl = `postgresql://${user}:${password}@${host}:${port}/${dbName}${process.env.NODE_ENV === 'production' ? '?sslmode=require' : ''}`;

    console.log('Seeding data for database:', dbUrl);

    // TODO: we need to give here the path to the schema.prisma file of the skeleton database that is stored in the separate package
    // maybe there is better way to handle this?
    // const command = `pnpm prisma db seed --schema=./node_modules/@timeslotter/db-reservation-app/prisma/schema.prisma`;
    const command = `pnpm prisma db seed --schema=./prisma/schema.prisma`;

    try {
      const statusOutput = execSync(command, {
        // TODO: maybe handle it by command from skeleton-db
        cwd: './node_modules/@timeslotter/db-reservation-app',
        env: {
          ...process.env,
          SKELETON_DATABASE_URL: dbUrl
        }
      });

      this.logger.log(`Seeding data status: ${statusOutput.toString()}`);
    } catch (error) {
      this.logger.error('Error when seeding data:', error);
    }
  }
}
