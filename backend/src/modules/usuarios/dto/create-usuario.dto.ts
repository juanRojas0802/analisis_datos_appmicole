// Archivo: src/modules/usuarios/dto/create-usuario.dto.ts
// Descripción: DTO para crear usuario

import { IsEmail, IsNotEmpty, IsOptional, MinLength, IsEnum } from 'class-validator';
import { Rol } from '@/types/enums';

/**
 * Data Transfer Object para crear usuario
 */
export class CreateUsuarioDto {
  /**
   * Nombre del usuario
   * @example "Juan"
   */
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  /**
   * Apellido del usuario
   * @example "Pérez"
   */
  @IsNotEmpty({ message: 'El apellido es requerido' })
  apellido: string;

  /**
   * Email único del usuario
   * @example "usuario@institucion.edu.co"
   */
  @IsEmail({}, { message: 'El email no es válido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;

  /**
   * Contraseña del usuario (mínimo 6 caracteres)
   * @example "miPassword123"
   */
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  @IsNotEmpty({ message: 'La contraseña es requerida' })
  password: string;

  /**
   * Rol del usuario
   * @example "DOCENTE"
   */
  @IsEnum(Rol, { message: 'El rol no es válido' })
  @IsNotEmpty({ message: 'El rol es requerido' })
  rol: Rol;

  /**
   * ID de la institución a la que pertenece
   * Se asigna automáticamente desde el token del usuario autenticado
   * @example "inst-123"
   */
  @IsOptional()
  institucionId?: string;
}
