// Archivo: src/common/exceptions/unauthorized.exception.ts
// Descripción: Excepción personalizada para errores de autenticación

import { UnauthorizedException as NestUnauthorizedException } from '@nestjs/common';

/**
 * Excepción lanzada cuando falla la autenticación
 * Extiende la excepción estándar de NestJS
 */
export class UnauthorizedException extends NestUnauthorizedException {
  constructor(mensaje: string = 'No autorizado') {
    super(mensaje);
  }
}
