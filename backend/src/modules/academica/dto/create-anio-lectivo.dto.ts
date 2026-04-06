// Archivo: src/modules/academica/dto/create-anio-lectivo.dto.ts
// Descripción: DTO para crear año lectivo

import { IsNotEmpty, IsDateString, Min, Max } from 'class-validator';

/**
 * Data Transfer Object para crear año lectivo
 */
export class CreateAnioLectivoDto {
  /**
   * Año del período lectivo
   * @example 2024
   */
  @IsNotEmpty({ message: 'El año es requerido' })
  @Min(2000, { message: 'El año debe ser válido' })
  @Max(2099, { message: 'El año debe ser válido' })
  ano: number;

  /**
   * Fecha de inicio del año lectivo
   * @example "2024-01-15T00:00:00Z"
   */
  @IsDateString()
  @IsNotEmpty({ message: 'La fecha de inicio es requerida' })
  fechaInicio: string;

  /**
   * Fecha de fin del año lectivo
   * @example "2024-11-30T00:00:00Z"
   */
  @IsDateString()
  @IsNotEmpty({ message: 'La fecha de fin es requerida' })
  fechaFin: string;
}
