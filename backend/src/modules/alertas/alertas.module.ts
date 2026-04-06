// Archivo: src/modules/alertas/alertas.module.ts
// Descripción: Módulo de alertas

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { AlertasService } from './services';
import { AlertasController } from './controllers';

/**
 * Módulo de alertas
 * Gestiona alertas de riesgo de deserción
 */
@Module({
  imports: [PrismaModule],
  providers: [AlertasService],
  controllers: [AlertasController],
  exports: [AlertasService],
})
export class AlertasModule {}
