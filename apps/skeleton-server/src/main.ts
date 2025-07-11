import { ContextIdFactory, NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

import { SkeletonModule } from './app.module';
import { AggregateByTenantContextIdStrategy } from './tenant/strategies/aggregate-by-tenant-context-id.strategy';

async function bootstrap() {
  const app = await NestFactory.create(SkeletonModule, {
    rawBody: true
  });

  const allowedOrigins = [];

  const frontendBaseUrl = process.env.FRONTEND_BASE_URL; // skeleton front
  const adminBackendUrl = process.env.ADMIN_BACKEND_BASE_URL; // admin backend

  if (adminBackendUrl) {
    allowedOrigins.push(adminBackendUrl);
  }

  if (frontendBaseUrl) {
    allowedOrigins.push(frontendBaseUrl);
    const subdomains = new RegExp(
      `^https?://([a-z0-9-]+\\.)*${frontendBaseUrl.replace('https://', '').replace('http://', '')}$`
    ); // skeleton front - accept all subdomains
    allowedOrigins.push(subdomains);

    const testSubdomains = new RegExp(
      `^https?://([a-z0-9-]+\\.)*${'http://myapp.local:3000'.replace('https://', '').replace('http://', '')}$`
    ); // skeleton front - accept all subdomains
    allowedOrigins.push(subdomains);
    allowedOrigins.push(testSubdomains);
  }

  app.enableCors({
    origin: allowedOrigins,
    credentials: true
  });

  app.use(cookieParser());

  const config = new DocumentBuilder()
    .setTitle('Timeslotter Skeleton API')
    .setDescription("The API of the Timeslotter's Skeleton App")
    .setVersion('1.0')
    .build();

  ContextIdFactory.apply(new AggregateByTenantContextIdStrategy());

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
  // await app.listen(process.env.PORT || 8080);
  await app.listen(8080);
}
bootstrap();
