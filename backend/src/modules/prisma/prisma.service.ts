// Archivo: src/modules/prisma/prisma.service.ts
// Descripción: Servicio de Prisma para conexión a la base de datos

import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * Servicio de Prisma
 * Proporciona acceso a la base de datos usando Prisma ORM
 * Se inicializa cuando el módulo se carga y se desconecta cuando se cierra
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  /**
   * Constructor de PrismaService
   */
  constructor() {
    super({
      // Imprimir consultas SQL en desarrollo (opcional)
      log: process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
    });
  }

  /**
   * Se ejecuta cuando el módulo se inicializa
   * Conecta a la base de datos
   */
  async onModuleInit() {
    await this.$connect();
  }

  /**
   * Se ejecuta cuando el módulo se destruye
   * Desconecta de la base de datos
   */
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
