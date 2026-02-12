import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      stopAtFirstError: false,
      exceptionFactory: (errors) => {
        const formatted: Record<string, string> = {};

        errors.forEach((err) => {
          if (err.constraints) {
            formatted[err.property] = Object.values(err.constraints)[0];
          }
        });

        return new BadRequestException({
          statusCode: 400,
          error: 'Bad Request',
          message: formatted,
        });
      },
    }),
  );

  await app.listen(3000);
}
bootstrap();
