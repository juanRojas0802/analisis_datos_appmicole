// Archivo: src/modules/auth/dto/login.dto.ts
// Descripción: DTO para login de usuarios

import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

/**
 * Data Transfer Object para login
 * Valida que el email sea único y la contraseña tenga mínimo 6 caracteres
 */
export class LoginDto {
  /**
   * Email del usuario
   * @example "usuario@institucion.edu.co"
   */
  @IsEmail({}, { message: 'El email no es válido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;

  /**
   * Contraseña del usuario
   * @example "miPassword123"
   */
  @IsNotEmpty({ message: 'La contraseña es requerida' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;
}
