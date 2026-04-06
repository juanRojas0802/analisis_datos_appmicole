// Archivo: src/modules/auth/dto/signup.dto.ts
// Descripción: DTO para registro de usuarios

import { IsEmail, IsNotEmpty, MinLength, IsString, IsOptional, IsUUID } from 'class-validator';

/**
 * Data Transfer Object para signup
 * Valida los datos necesarios para crear un nuevo usuario
 */
export class SignupDto {
  /** Nombre del usuario */
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  /** Apellido del usuario (opcional) */
  @IsString()
  @IsOptional()
  apellido?: string;

  /** Email del usuario (único) */
  @IsEmail({}, { message: 'El email no es válido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;

  /** ID de la institución donde trabaja (UUID) */
  @IsUUID('all', { message: 'El ID de institución no es válido' })
  @IsNotEmpty({ message: 'La institución es requerida' })
  institucionId: string;

  /** Contraseña (mínimo 6 caracteres) */
  @IsNotEmpty({ message: 'La contraseña es requerida' })
  @MinLength(6, { message: 'La contraseña debe tener mínimo 6 caracteres' })
  password: string;
}
