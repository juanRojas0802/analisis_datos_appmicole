// Archivo: src/common/exceptions/conflict.exception.ts
// Descripción: Excepción para conflictos (duplicados, restricciones)

import { HttpException, HttpStatus } from '@nestjs/common';

/**
 * Excepción para conflictos de recursos
 * Usado cuando hay violaciones de restricciones únicas o duplicados
 * HTTP 409 Conflict
 */
export class ConflictException extends HttpException {
  /**
   * Constructor
   * @param {string} message Mensaje de error
   */
  constructor(message: string) {
    super(message, HttpStatus.CONFLICT);
  }
}
