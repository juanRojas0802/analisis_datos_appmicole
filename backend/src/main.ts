// Archivo: src/main.ts
// Descripción: Punto de entrada de la aplicación NestJS

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

/**
 * Función principal que inicia la aplicación
 * Configura los pipes de validación y otros ajustes globales
 */
async function bootstrap() {
  // Crear la aplicación NestJS
  const app = await NestFactory.create(AppModule);

  // Configurar CORS
  const isDevelopment = process.env.NODE_ENV === 'development';
  const allowedOrigins = [
    'http://localhost:3001',
    'http://localhost:3000',
    'http://127.0.0.1:3001',
    'http://127.0.0.1:3000',
    'http://localhost:5173',
  ];

  app.enableCors({
    origin: (origin, callback) => {
      if (isDevelopment) {
        // En desarrollo, permitir cualquier origen
        callback(null, true);
      } else if (!origin || allowedOrigins.includes(origin)) {
        // En producción, validar el origin
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Habilitar validación global con class-validator y class-transformer
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Eliminar propiedades que no son DTO
      forbidNonWhitelisted: true, // Lanzar error si hay propiedades extras
      transform: true, // Transformar automáticamente a los tipos DTO
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Configurar el prefijo global de rutas
  app.setGlobalPrefix('api/v1');

  // Obtener el puerto del .env o usar 3000 por defecto
  const port = process.env.PORT || 3000;

  // Iniciar el servidor
  await app.listen(port, () => {
    console.log(`\n🚀 Servidor ejecutándose en http://localhost:${port}`);
    console.log(`📚 Documentación disponible en http://localhost:${port}/api/docs`);
    console.log(`🔒 Ambiente: ${process.env.NODE_ENV || 'development'}\n`);
  });
}

// Invocar la función de inicio
bootstrap();
