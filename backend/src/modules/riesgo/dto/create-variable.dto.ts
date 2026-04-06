// Archivo: src/modules/riesgo/dto/create-variable.dto.ts
// Descripción: DTO para crear variable de riesgo

import { IsNotEmpty, IsOptional, IsNumber, Min, Max } from 'class-validator';

/**
 * Data Transfer Object para crear variable de riesgo
 */
export class CreateVariableDto {
  /**
   * Nombre de la variable
   * @example "Inasistencias"
   */
  @IsNotEmpty({ message: 'El nombre de la variable es requerido' })
  nombre: string;

  /**
   * Descripción de la variable
   * @example "Número de inasistencias del estudiante"
   */
  @IsOptional()
  descripcion?: string;

  /**
   * Peso de la variable en el cálculo de riesgo
   * @example 0.8
   */
  @IsOptional()
  @IsNumber()
  @Min(0.1)
  @Max(1.0)
  peso?: number;

  /**
   * ID del componente al que pertenece
   * @example "componente-123"
   */
  @IsNotEmpty({ message: 'El ID del componente es requerido' })
  componenteId: string;
}
