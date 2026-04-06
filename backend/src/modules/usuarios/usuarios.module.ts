// Archivo: src/modules/usuarios/usuarios.module.ts
// Descripción: Módulo de usuarios

import { Module } from '@nestjs/common';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { AuthModule } from '@modules/auth/auth.module';
import { UsuariosService } from './services';
import { UsuariosController } from './controllers';

/**
 * Módulo de usuarios
 * Proporciona funcionalidad de CRUD para usuarios
 * Incluye:
 * - Crear usuarios
 * - Obtener usuarios
 * - Actualizar usuarios
 * - Eliminar usuarios (soft delete)
 */
@Module({
  imports: [PrismaModule, AuthModule],
  providers: [UsuariosService],
  controllers: [UsuariosController],
  exports: [UsuariosService],
})
export class UsuariosModule {}
