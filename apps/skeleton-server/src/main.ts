import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';

import { SkeletonModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(SkeletonModule);
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true
  });
  app.use(cookieParser());
  await app.listen(process.env.PORT || 8080);
}
bootstrap();
