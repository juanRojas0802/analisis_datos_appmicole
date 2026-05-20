import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { CuestionariosService } from './services/cuestionarios.service';
import { CuestionariosController } from './controllers/cuestionarios.controller';

@Module({
  imports: [PrismaModule],
  controllers: [CuestionariosController],
  providers: [CuestionariosService],
})
export class CuestionariosModule {}
