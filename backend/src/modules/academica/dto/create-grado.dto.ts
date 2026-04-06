// Archivo: src/modules/academica/dto/create-grado.dto.ts
// Descripción: DTO para crear grado

import { IsNotEmpty, Min, Max } from 'class-validator';

/**
 * Data Transfer Object para crear grado
 */
export class CreateGradoDto {
  /**
   * Número del grado (1 a 11)
   * @example 1
   */
  @IsNotEmpty({ message: 'El número de grado es requerido' })
  @Min(1, { message: 'El grado debe estar entre 1 y 11' })
  @Max(11, { message: 'El grado debe estar entre 1 y 11' })
  numero: number;

  /**
   * Nombre del grado
   * @example "Primero"
   */
  @IsNotEmpty({ message: 'El nombre del grado es requerido' })
  nombreGrado: string;
}
