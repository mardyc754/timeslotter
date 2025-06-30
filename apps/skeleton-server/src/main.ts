import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

import { SkeletonModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(SkeletonModule, {
    rawBody: true
  });

  app.enableCors({
    origin: [
      'http://localhost:3000', // skeleton front
      'http://localhost:8081' // admin backend
    ],
    credentials: true
  });

  app.use(cookieParser());

  const config = new DocumentBuilder()
    .setTitle('Timeslotter Skeleton API')
    .setDescription("The API of the Timeslotter's Skeleton App")
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
  // await app.listen(process.env.PORT || 8080);
  await app.listen(8080);
}
bootstrap();
