import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as compression from 'compression';
import * as helmet from 'helmet';
import { json, urlencoded } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Custom middleware to handle CORS content-type issues
  app.use('/api/inventory', (req, res, next) => {
    if (req.method === 'POST' && req.headers['content-type'] === 'text/plain;charset=UTF-8') {
      console.log('=== CORS CONTENT-TYPE FIX ===');
      console.log('Original content-type:', req.headers['content-type']);
      req.headers['content-type'] = 'application/json';
      console.log('Fixed content-type:', req.headers['content-type']);
    }
    next();
  });

  // Body parser middleware - must come before other middleware
  app.use(json({ limit: '10mb' }));
  app.use(urlencoded({ extended: true, limit: '10mb' }));

  // Security middleware
  app.use(helmet.default());
  app.use(compression());

  // CORS configuration
  app.enableCors({
    origin: [
      process.env.CORS_ORIGIN || 'http://localhost:3000',
      'http://localhost:3000',
      'http://localhost:3003',
      'http://localhost:3005',  // Add the current frontend port
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global prefix
  app.setGlobalPrefix('api');

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Vendor Management API')
    .setDescription(
      'Cloud-based SaaS platform for vendor management and inventory tracking',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Authentication endpoints')
    .addTag('vendors', 'Vendor management endpoints')
    .addTag('inventory', 'Inventory management endpoints')
    .addTag('purchase-orders', 'Purchase order endpoints')
    .addTag('forecasts', 'ML forecasting endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
