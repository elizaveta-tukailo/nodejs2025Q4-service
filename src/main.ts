import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import * as yaml from 'js-yaml';
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { SwaggerModule, OpenAPIObject } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.setGlobalPrefix('api');
  const filePath = path.resolve(__dirname, '../doc/api.yaml');
  const yamlContent = await fs.readFile(filePath, 'utf8');
  const swaggerDocument = yaml.load(yamlContent) as OpenAPIObject;

  SwaggerModule.setup('api/docs', app, swaggerDocument);

  await app.listen(4000);
}
bootstrap();
