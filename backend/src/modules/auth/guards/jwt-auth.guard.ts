// Archivo: src/modules/auth/guards/jwt-auth.guard.ts
// Descripción: Guard para validar autenticación JWT

import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard que valida que el usuario esté autenticado con JWT
 * Se aplica a los controladores o métodos que requieren autenticación
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  /**
   * Valida la solicitud
   * @param context Contexto de ejecución
   * @returns true si la validación es exitosa
   * @throws UnauthorizedException si el token es inválido
   */
  canActivate(context: ExecutionContext) {
    // Aquí se puede agregar lógica personalizada si se necesita
    return super.canActivate(context);
  }

  /**
   * Maneja errores de autenticación
   * @param err Error de autenticación
   * @throws UnauthorizedException siempre
   */
  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      throw (
        err ||
        new UnauthorizedException('Token inválido o expirado')
      );
    }
    return user;
  }
}
