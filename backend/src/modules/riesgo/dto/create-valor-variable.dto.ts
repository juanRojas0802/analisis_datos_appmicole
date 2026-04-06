// Archivo: src/modules/riesgo/dto/create-valor-variable.dto.ts
// Descripción: DTO para registrar valor de variable

import { IsNotEmpty, IsNumber, Min, Max, IsOptional, IsUUID } from 'class-validator';

/**
 * Data Transfer Object para registrar valor de variable de riesgo
 */
export class CreateValorVariableDto {
  /**
   * Valor numérico de la variable (0-100)
   * @example 75
   */
  @IsNotEmpty({ message: 'El valor es requerido' })
  @IsNumber()
  @Min(0)
  @Max(100)
  valor: number;

  /**
   * Observaciones adicionales
   * @example "El estudiante ha mejorado la asistencia"
   */
  @IsOptional()
  observaciones?: string;

  /**
   * ID del estudiante
   * @example "estudiante-123"
   */
  @IsNotEmpty({ message: 'El ID del estudiante es requerido' })
  estudianteId: string;

  /**
   * ID de la variable
   * @example "variable-123"
   */
  @IsNotEmpty({ message: 'El ID de la variable es requerido' })
  variableId: string;

  /**
   * ID del año lectivo
   * @example "ano-123"
   */
  @IsNotEmpty({ message: 'El ID del año lectivo es requerido' })
  anioLectivoId: string;
}
