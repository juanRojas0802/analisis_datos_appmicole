// Archivo: src/modules/auth/guards/roles.guard.ts
// Descripción: Guard para validar roles de usuario

import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

/**
 * Guard que valida que el usuario tenga los roles requeridos
 * Se utiliza junto con el decorador @Roles()
 *
 * @example
 * @Get()
 * @UseGuards(JwtAuthGuard, RolesGuard)
 * @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
 * obtenerDatos() {
 *   // Solo administrador y psicoorientador pueden acceder
 * }
 */
@Injectable()
export class RolesGuard implements CanActivate {
  /**
   * Constructor que inyecta el Reflector
   * @param reflector Servicio Reflector de NestJS
   */
  constructor(private reflector: Reflector) {}

  /**
   * Valida que el usuario tenga los roles requeridos
   * @param context Contexto de ejecución
   * @returns true si el usuario tiene los roles requeridos
   * @throws ForbiddenException si el usuario no tiene los roles requeridos
   */
  canActivate(context: ExecutionContext): boolean {
    // Obtener los roles requeridos del decorador
    const rolesRequeridos = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );

    // Si no hay roles requeridos, permitir acceso
    if (!rolesRequeridos || rolesRequeridos.length === 0) {
      return true;
    }

    // Obtener el usuario de la solicitud
    const request = context.switchToHttp().getRequest();
    const usuario = request.user;

    // Verificar que el usuario esté autenticado
    if (!usuario) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    // Validar que el usuario tenga uno de los roles requeridos
    const tieneRol = rolesRequeridos.includes(usuario.rol);

    if (!tieneRol) {
      throw new ForbiddenException(
        `Se requiere uno de estos roles: ${rolesRequeridos.join(', ')}`,
      );
    }

    return true;
  }
}
