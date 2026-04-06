// Archivo: src/modules/usuarios/dto/update-usuario.dto.ts
// Descripción: DTO para actualizar usuario

import { IsEmail, IsOptional, MinLength, IsEnum } from 'class-validator';
import { Rol } from '@/types/enums';

/**
 * Data Transfer Object para actualizar usuario
 * Todos los campos son opcionales
 */
export class UpdateUsuarioDto {
  /**
   * Nombre del usuario
   * @example "Juan"
   */
  @IsOptional()
  nombre?: string;

  /**
   * Apellido del usuario
   * @example "Pérez"
   */
  @IsOptional()
  apellido?: string;

  /**
   * Email del usuario
   * @example "usuario@institucion.edu.co"
   */
  @IsOptional()
  @IsEmail({}, { message: 'El email no es válido' })
  email?: string;

  /**
   * Contraseña del usuario
   * @example "miPassword123"
   */
  @IsOptional()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password?: string;

  /**
   * Rol del usuario
   * @example "DOCENTE"
   */
  @IsOptional()
  @IsEnum(Rol, { message: 'El rol no es válido' })
  rol?: Rol;

  /**
   * Estado del usuario (activo/inactivo)
   * @example true
   */
  @IsOptional()
  activo?: boolean;
}
