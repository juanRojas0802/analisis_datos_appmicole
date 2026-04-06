// Archivo: src/modules/estudiantes/dto/create-acudiente.dto.ts
// Descripción: DTO para crear acudiente

import { IsNotEmpty, IsOptional, IsEmail } from 'class-validator';

/**
 * Data Transfer Object para crear acudiente (padre o responsable)
 */
export class CreateAcudienteDto {
  /**
   * Nombre del acudiente
   * @example "Miguel"
   */
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  /**
   * Apellido del acudiente
   * @example "Rodríguez"
   */
  @IsOptional()
  apellido?: string;

  /**
   * Teléfono del acudiente
   * @example "+57 312 1234567"
   */
  @IsOptional()
  telefono?: string;

  /**
   * Email del acudiente
   * @example "miguel@email.com"
   */
  @IsOptional()
  @IsEmail()
  email?: string;

  /**
   * Parentesco con el estudiante
   * @example "Padre"
   */
  @IsOptional()
  parentesco?: string;

  /**
   * Dirección del acudiente
   * @example "Calle 10 # 5-20, Bogotá"
   */
  @IsOptional()
  direccion?: string;
}
