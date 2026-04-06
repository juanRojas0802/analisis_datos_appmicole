// Archivo: src/modules/estudiantes/dto/update-estudiante.dto.ts
// Descripción: DTO para actualizar estudiante

import { IsOptional, IsEnum, IsDateString } from 'class-validator';
import { Sexo } from '@/types/enums';

/**
 * Data Transfer Object para actualizar estudiante
 * Todos los campos son opcionales
 */
export class UpdateEstudianteDto {
  /**
   * Nombre del estudiante
   * @example "Carlos"
   */
  @IsOptional()
  nombre?: string;

  /**
   * Apellido del estudiante
   * @example "Rodríguez"
   */
  @IsOptional()
  apellido?: string;

  /**
   * Documento del estudiante
   * @example "1023456789"
   */
  @IsOptional()
  documento?: string;

  /**
   * Fecha de nacimiento
   * @example "2010-05-15T00:00:00Z"
   */
  @IsOptional()
  @IsDateString()
  fechaNacimiento?: string;

  /**
   * Sexo del estudiante
   * @example "MASCULINO"
   */
  @IsOptional()
  @IsEnum(Sexo, { message: 'El sexo no es válido' })
  sexo?: Sexo;

  /**
   * ID del curso
   * @example "curso-123"
   */
  @IsOptional()
  cursoId?: string;

  /**
   * Estado del estudiante
   * @example true
   */
  @IsOptional()
  activo?: boolean;

  /**
   * ID de la institución
   */
  @IsOptional()
  institucionId?: string;
}
