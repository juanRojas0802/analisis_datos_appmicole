// Archivo: src/modules/auth/services/jwt.service.ts
// Descripción: Servicio para manejar operaciones JWT

import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';

/**
 * Interfaz que representa el payload del JWT
 */
interface JwtPayload {
  sub: string; // ID del usuario
  email: string;
  rol: string;
  institucionId: string;
}

/**
 * Servicio para generar y validar tokens JWT
 * Proporciona métodos para crear tokens de acceso y extraer información del payload
 */
@Injectable()
export class JwtTokenService {
  /**
   * Constructor que inyecta el servicio JWT de NestJS
   * @param jwtService Servicio JWT de NestJS
   */
  constructor(private jwtService: NestJwtService) {}

  /**
   * Genera un token JWT para un usuario
   * @param usuarioId ID del usuario
   * @param email Email del usuario
   * @param rol Rol del usuario
   * @param institucionId ID de la institución
   * @returns Token JWT
   *
   * @example
   * const token = this.jwtService.generarToken(
   *   'user-123',
   *   'usuario@institucion.edu.co',
   *   'DOCENTE',
   *   'inst-456'
   * );
   */
  generarToken(
    usuarioId: string,
    email: string,
    rol: string,
    institucionId: string,
  ): string {
    const payload: JwtPayload = {
      sub: usuarioId,
      email,
      rol,
      institucionId,
    };

    return this.jwtService.sign(payload);
  }

  /**
   * Valida y decodifica un token JWT
   * @param token Token a validar
   * @returns Payload decodificado
   * @throws Error si el token es inválido
   */
  validarToken(token: string): JwtPayload {
    return this.jwtService.verify(token);
  }

  /**
   * Decodifica un token sin validar la firma
   * Útil para obtener información del token en middleware
   * @param token Token a decodificar
   * @returns Payload decodificado
   */
  decodificarToken(token: string): JwtPayload {
    return this.jwtService.decode(token) as JwtPayload;
  }
}
