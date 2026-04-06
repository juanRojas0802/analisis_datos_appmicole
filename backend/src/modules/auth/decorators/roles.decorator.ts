// Archivo: src/modules/auth/decorators/roles.decorator.ts
// Descripción: Decorador para especificar roles requeridos

import { SetMetadata } from '@nestjs/common';

/**
 * Decorador que especifica los roles permitidos para un endpoint
 * Se usa junto con RolesGuard
 *
 * @param roles Roles permitidos
 * @returns Decorador
 *
 * @example
 * @Post()
 * @UseGuards(JwtAuthGuard, RolesGuard)
 * @Roles('ADMINISTRADOR')
 * crearUsuario(dto: CreateUsuarioDto) {
 *   // Solo administrador
 * }
 */
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);
