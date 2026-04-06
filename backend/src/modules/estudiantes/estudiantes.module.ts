// Archivo: src/modules/estudiantes/estudiantes.module.ts
// Descripción: Módulo de estudiantes

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { EstudiantesService } from './services';
import { EstudiantesController } from './controllers';

/**
 * Módulo de estudiantes
 * Proporciona funcionalidad de CRUD para estudiantes y sus acudientes
 */
@Module({
  imports: [PrismaModule],
  providers: [EstudiantesService],
  controllers: [EstudiantesController],
  exports: [EstudiantesService],
})
export class EstudiantesModule {}
