// Archivo: src/modules/instituciones/dto/update-institucion.dto.ts
// Descripción: DTO para actualizar institución

import { IsOptional, IsEnum } from 'class-validator';
import { TipoInstitucion } from '@/types/enums';

/**
 * Data Transfer Object para actualizar institución
 * Todos los campos son opcionales
 */
export class UpdateInstitucionDto {
  /**
   * Nombre de la institución
   * @example "Colegio Técnico Comercial San Rafael"
   */
  @IsOptional()
  nombre?: string;

  /**
   * Código DANE de la institución
   * @example "205001001000"
   */
  @IsOptional()
  codigoDane?: string;

  /**
   * Tipo de institución
   * @example "PUBLICA"
   */
  @IsOptional()
  @IsEnum(TipoInstitucion, { message: 'El tipo de institución no es válido' })
  tipo?: TipoInstitucion;

  /**
   * Dirección de la institución
   * @example "Carrera 5 # 12-34, Bogotá"
   */
  @IsOptional()
  direccion?: string;

  /**
   * Teléfono de contacto
   * @example "+57 1 2345678"
   */
  @IsOptional()
  telefono?: string;

  /**
   * Estado de la institución
   * @example true
   */
  @IsOptional()
  activa?: boolean;
}
