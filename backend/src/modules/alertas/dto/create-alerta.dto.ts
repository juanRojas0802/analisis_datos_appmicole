// Archivo: src/modules/alertas/dto/create-alerta.dto.ts
// Descripción: DTO para crear alerta

import { IsNotEmpty, IsOptional } from 'class-validator';

/**
 * Data Transfer Object para crear alerta
 */
export class CreateAlertaDto {
  /**
   * Descripción de la alerta
   * @example "Estudiante en riesgo crítico por inasistencias"
   */
  @IsNotEmpty({ message: 'La descripción es requerida' })
  descripcion: string;

  /**
   * ID del estudiante
   * @example "estudiante-123"
   */
  @IsNotEmpty({ message: 'El ID del estudiante es requerido' })
  estudianteId: string;

  /**
   * ID de la variable de riesgo
   * @example "variable-123"
   */
  @IsNotEmpty({ message: 'El ID de la variable es requerido' })
  variableId: string;

  /**
   * ID del nivel de riesgo
   * @example "nivel-123"
   */
  @IsNotEmpty({ message: 'El ID del nivel de riesgo es requerido' })
  nivelRiesgoId: string;

  /**
   * ID del año lectivo
   * @example "ano-123"
   */
  @IsNotEmpty({ message: 'El ID del año lectivo es requerido' })
  anioLectivoId: string;
}
