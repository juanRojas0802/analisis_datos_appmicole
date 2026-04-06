// Archivo: src/modules/riesgo/riesgo.module.ts
// Descripción: Módulo de riesgo

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { RiesgoService } from './services';
import { RiesgoController } from './controllers';

/**
 * Módulo de riesgo
 * Gestiona componentes, variables y valores de riesgo
 */
@Module({
  imports: [PrismaModule],
  providers: [RiesgoService],
  controllers: [RiesgoController],
  exports: [RiesgoService],
})
export class RiesgoModule {}
