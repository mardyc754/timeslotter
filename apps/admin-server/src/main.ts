import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3001', // TODO: move to environment variable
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

  // await app.listen(process.env.PORT || 8081);
  await app.listen(8081);
}
bootstrap();
