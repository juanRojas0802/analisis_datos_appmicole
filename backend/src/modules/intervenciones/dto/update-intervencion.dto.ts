// Archivo: src/modules/intervenciones/dto/update-intervencion.dto.ts
// Descripción: DTO para actualizar intervención

import { IsOptional, IsEnum } from 'class-validator';
import { ResultadoIntervencion, TipoIntervencion } from '@prisma/client';

/**
 * Data Transfer Object para actualizar intervención
 */
export class UpdateIntervencionDto {
  /**
   * Descripción de la intervención
   */
  @IsOptional()
  descripcion?: string;

  /**
   * Tipo de intervención
   */
  @IsOptional()
  @IsEnum(TipoIntervencion)
  tipo?: TipoIntervencion;

  /**
   * Observaciones adicionales
   */
  @IsOptional()
  observaciones?: string;

  /**
   * Resultado de la intervención
   * @example "COMPLETADA"
   */
  @IsOptional()
  @IsEnum(ResultadoIntervencion)
  resultado?: ResultadoIntervencion;
}
