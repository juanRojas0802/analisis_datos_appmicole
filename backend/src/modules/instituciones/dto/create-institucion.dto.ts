// Archivo: src/modules/instituciones/dto/create-institucion.dto.ts
// Descripción: DTO para crear institución

import { IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { TipoInstitucion } from '@/types/enums';

/**
 * Data Transfer Object para crear institución
 */
export class CreateInstitucionDto {
  /**
   * Nombre de la institución
   * @example "Colegio Técnico Comercial San Rafael"
   */
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  /**
   * Código DANE de la institución (único)
   * @example "205001001000"
   */
  @IsOptional()
  codigoDane?: string;

  /**
   * Tipo de institución
   * @example "PUBLICA"
   */
  @IsEnum(TipoInstitucion, { message: 'El tipo de institución no es válido' })
  @IsNotEmpty({ message: 'El tipo es requerido' })
  tipo: TipoInstitucion;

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
}
