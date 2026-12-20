import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import GlobalExeceptionFilter from './http-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
   app.use(helmet())
   app.useGlobalPipes(new ValidationPipe());
   app.useGlobalFilters(new GlobalExeceptionFilter())
  app.enableCors({
  origin: ['http://localhost:4200'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap(
  
);
