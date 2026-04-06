// Archivo: src/modules/intervenciones/dto/create-intervencion.dto.ts
// Descripción: DTO para crear intervención

import { IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { TipoIntervencion } from '@prisma/client';

/**
 * Data Transfer Object para crear intervención
 */
export class CreateIntervencionDto {
  /**
   * Descripción de la intervención
   * @example "Reunión con estudiante para hablar sobre el bajo rendimiento"
   */
  @IsNotEmpty({ message: 'La descripción es requerida' })
  descripcion: string;

  /**
   * Tipo de intervención
   * @example "ACADEMICA"
   */
  @IsEnum(TipoIntervencion, { message: 'El tipo de intervención no es válido' })
  @IsNotEmpty({ message: 'El tipo es requerido' })
  tipo: TipoIntervencion;

  /**
   * Observaciones adicionales
   * @example "El estudiante mostró interés en mejorar"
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
   * ID del año lectivo
   * @example "ano-123"
   */
  @IsNotEmpty({ message: 'El ID del año lectivo es requerido' })
  anioLectivoId: string;
}
