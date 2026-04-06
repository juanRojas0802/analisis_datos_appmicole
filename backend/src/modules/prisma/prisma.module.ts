// Archivo: src/modules/prisma/prisma.module.ts
// Descripción: Módulo de Prisma

import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * Módulo de Prisma
 * Proporciona el servicio de Prisma a toda la aplicación
 * Se importa en AppModule y se hace global
 */
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
