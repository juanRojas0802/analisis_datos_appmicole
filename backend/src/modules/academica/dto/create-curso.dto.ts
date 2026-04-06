// Archivo: src/modules/academica/dto/create-curso.dto.ts
// Descripción: DTO para crear curso

import { IsNotEmpty } from 'class-validator';

/**
 * Data Transfer Object para crear curso
 */
export class CreateCursoDto {
  /**
   * Nombre del curso
   * @example "6A"
   */
  @IsNotEmpty({ message: 'El nombre del curso es requerido' })
  nombre: string;

  /**
   * ID del grado al que pertenece
   * @example "grado-123"
   */
  @IsNotEmpty({ message: 'El ID del grado es requerido' })
  gradoId: string;
}
