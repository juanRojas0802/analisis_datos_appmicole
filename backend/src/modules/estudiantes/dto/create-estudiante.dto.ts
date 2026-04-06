// Archivo: src/modules/estudiantes/dto/create-estudiante.dto.ts
// Descripción: DTO para crear estudiante

import { IsNotEmpty, IsEnum, IsDateString, IsOptional } from 'class-validator';
import { Sexo } from '@/types/enums';

/**
 * Data Transfer Object para crear estudiante
 */
export class CreateEstudianteDto {
  /**
   * Nombre del estudiante
   * @example "Carlos"
   */
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  /**
   * Apellido del estudiante
   * @example "Rodríguez"
   */
  @IsNotEmpty({ message: 'El apellido es requerido' })
  apellido: string;

  /**
   * Documento del estudiante (cédula o similar)
   * @example "1023456789"
   */
  @IsNotEmpty({ message: 'El documento es requerido' })
  documento: string;

  /**
   * Fecha de nacimiento
   * @example "2010-05-15T00:00:00Z"
   */
  @IsDateString()
  @IsNotEmpty({ message: 'La fecha de nacimiento es requerida' })
  fechaNacimiento: string;

  /**
   * Sexo del estudiante
   * @example "MASCULINO"
   */
  @IsEnum(Sexo, { message: 'El sexo no es válido' })
  @IsNotEmpty({ message: 'El sexo es requerido' })
  sexo: Sexo;

  /**
   * ID del curso al que pertenece
   * @example "curso-123"
   */
  @IsNotEmpty({ message: 'El ID del curso es requerido' })
  cursoId: string;

  /**
   * ID de la institución (opcional, si no se envía se usa la del usuario autenticado)
   * @example "inst-123"
   */
  @IsOptional()
  institucionId?: string;
}
