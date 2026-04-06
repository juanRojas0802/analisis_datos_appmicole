// Archivo: src/modules/academica/academica.module.ts
// Descripción: Módulo académico

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { AcademicaService } from './services';
import { AcademicaController } from './controllers';

/**
 * Módulo académico
 * Gestiona grados, cursos y años lectivos
 */
@Module({
  imports: [PrismaModule],
  providers: [AcademicaService],
  controllers: [AcademicaController],
  exports: [AcademicaService],
})
export class AcademicaModule {}
