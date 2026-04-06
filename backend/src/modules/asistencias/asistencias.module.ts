import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AsistenciasController } from './controllers/asistencias.controller';
import { AsistenciasService } from './services/asistencias.service';

@Module({
  imports: [PrismaModule],
  controllers: [AsistenciasController],
  providers: [AsistenciasService],
  exports: [AsistenciasService],
})
export class AsistenciasModule {}
