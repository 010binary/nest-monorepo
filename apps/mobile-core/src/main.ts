import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createValidationPipe, ValidationExceptionFilter } from '@shared-lib/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  app.useGlobalPipes(createValidationPipe());
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  app.useGlobalFilters(new ValidationExceptionFilter());

  await app.listen(process.env.PORT ?? 6000);
}

bootstrap();
