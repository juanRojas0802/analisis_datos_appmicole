// Archivo: src/modules/instituciones/instituciones.module.ts
// Descripción: Módulo de instituciones

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { InstitucionesService } from './services';
import { InstitucionesController } from './controllers';

/**
 * Módulo de instituciones
 * Proporciona funcionalidad de CRUD para instituciones educativas
 */
@Module({
  imports: [PrismaModule],
  providers: [InstitucionesService],
  controllers: [InstitucionesController],
  exports: [InstitucionesService],
})
export class InstitucionesModule {}
