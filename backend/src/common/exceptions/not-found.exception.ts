// Archivo: src/common/exceptions/not-found.exception.ts
// Descripción: Excepción personalizada para recurso no encontrado

import { NotFoundException as NestNotFoundException } from '@nestjs/common';

/**
 * Excepción lanzada cuando un recurso no es encontrado
 * Extiende la excepción estándar de NestJS
 */
export class NotFoundException extends NestNotFoundException {
  constructor(recurso: string = 'Recurso') {
    super(`${recurso} no encontrado`);
  }
}
