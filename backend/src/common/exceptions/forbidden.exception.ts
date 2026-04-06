// Archivo: src/common/exceptions/forbidden.exception.ts
// Descripción: Excepción personalizada para acceso prohibido

import { ForbiddenException as NestForbiddenException } from '@nestjs/common';

/**
 * Excepción lanzada cuando el usuario no tiene permisos
 * Extiende la excepción estándar de NestJS
 */
export class ForbiddenException extends NestForbiddenException {
  constructor(mensaje: string = 'Acceso prohibido') {
    super(mensaje);
  }
}
