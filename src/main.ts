import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { appConfig } from './config/app.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: [appConfig.logLevel],
  });

  await app.listen(appConfig.port, appConfig.host);
  Logger.log(`Listening on ${appConfig.host}:${appConfig.port}`, 'Bootstrap');
}

void bootstrap();
