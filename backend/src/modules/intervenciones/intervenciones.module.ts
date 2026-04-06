// Archivo: src/modules/intervenciones/intervenciones.module.ts
// Descripción: Módulo de intervenciones

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { IntervencionesService } from './services';
import { IntervencionesController } from './controllers';

/**
 * Módulo de intervenciones
 * Gestiona el registro y seguimiento de intervenciones para prevenir la deserción
 */
@Module({
  imports: [PrismaModule],
  providers: [IntervencionesService],
  controllers: [IntervencionesController],
  exports: [IntervencionesService],
})
export class IntervencionesModule {}
