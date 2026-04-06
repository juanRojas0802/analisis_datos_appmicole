// Archivo: src/modules/riesgo/dto/create-componente.dto.ts
// Descripción: DTO para crear componente de riesgo

import { IsNotEmpty, IsOptional } from 'class-validator';

/**
 * Data Transfer Object para crear componente de riesgo
 */
export class CreateComponenteDto {
  /**
   * Nombre del componente
   * @example "ACADEMICO"
   */
  @IsNotEmpty({ message: 'El nombre del componente es requerido' })
  nombre: string;

  /**
   * Descripción del componente
   * @example "Variables relacionadas con el rendimiento académico"
   */
  @IsOptional()
  descripcion?: string;
}
