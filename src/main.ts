import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

const PORT = process.env.PORT || 3001;

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    // logger: ['error', 'warn', 'log', 'debug', 'verbose'],
    cors: true, // mesma coisa do app.enableCors() ?
  });
  // app.enableCors();
  app.setGlobalPrefix('customer-api');

  logger.log('Application initialized successfully');

  const config = new DocumentBuilder()
    .setTitle('NestJS Example')
    .setDescription('The NestJS API description')
    .setVersion('1.0')
    // .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: 'docs',
  });

  await app.listen(PORT);
  logger.log(`Server running on port ${PORT}`);
}
bootstrap().catch((err) => console.error(err));
