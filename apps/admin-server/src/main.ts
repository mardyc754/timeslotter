import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

// import * as dotenv from 'dotenv';
import { AppModule } from './app.module';

async function bootstrap() {
  // dotenv.config();
  const app = await NestFactory.create(AppModule);
  const allowedOrigins = [];

  const frontendBaseUrl = process.env.ADMIN_FRONTEND_BASE_URL; // skeleton front
  const skeletonBackendUrl = process.env.SKELETON_BACKEND_BASE_URL; // skeleton

  if (skeletonBackendUrl) {
    allowedOrigins.push(skeletonBackendUrl);
  }

  if (frontendBaseUrl) {
    allowedOrigins.push(frontendBaseUrl);
  }

  app.enableCors({
    origin: allowedOrigins,
    credentials: true
  });
  app.use(cookieParser());

  const config = new DocumentBuilder()
    .setTitle('Timeslotter Admin Panel App API')
    .setDescription("The API of the Timeslotter's Admin Panel App")
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT || 8081);
}
bootstrap();
