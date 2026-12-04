<<<<<<< HEAD
import 'reflect-metadata';
import 'dotenv/config';
=======
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
<<<<<<< HEAD
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
=======
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // drops any fields not declared in the DTO
      transform: true, // converts types, e.g. query "?page=2" becomes the number 2
    }),
  );
  app.enableCors(); // allows browsers on other addresses (like a React app) to call this API
  await app.listen(3000);
}
bootstrap();
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
