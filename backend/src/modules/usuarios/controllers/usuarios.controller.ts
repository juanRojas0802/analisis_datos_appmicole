// Archivo: src/modules/usuarios/controllers/usuarios.controller.ts
// Descripción: Controlador de usuarios

import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { Roles } from '@modules/auth/decorators';
import { Rol } from '@/types/enums';
import { UsuariosService } from '../services';
import { CreateUsuarioDto, UpdateUsuarioDto } from '../dto';

/**
 * Controlador de usuarios
 * Maneja las operaciones CRUD de usuarios
 *
 * Rutas:
 * - POST /usuarios - Crear usuario
 * - GET /usuarios - Obtener todos los usuarios
 * - GET /usuarios/:id - Obtener usuario por ID
 * - PUT /usuarios/:id - Actualizar usuario
 * - DELETE /usuarios/:id - Eliminar usuario
 */
@Controller('usuarios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsuariosController {
  /**
   * Constructor que inyecta el servicio de usuarios
   * @param usuariosService Servicio de usuarios
   */
  constructor(private usuariosService: UsuariosService) {}

  /**
   * Crear un nuevo usuario
   * Solo el administrador puede crear usuarios
   *
   * @param dto Datos del usuario
   * @param request Solicitud HTTP (contiene el usuario autenticado)
   * @returns Usuario creado
   *
   * @example
   * POST /usuarios
   * Authorization: Bearer <token>
   * {
   *   "nombre": "Juan",
   *   "apellido": "Pérez",
   *   "email": "juan@institucion.edu.co",
   *   "password": "miPassword123",
   *   "rol": "DOCENTE"
   * }
   */
  @Post()
  @Roles('ADMINISTRADOR')
  async crear(@Body() dto: CreateUsuarioDto, @Request() request: any) {
    return await this.usuariosService.crear(
      dto,
      request.user.institucionId,
    );
  }

  /**
   * Obtener todos los usuarios de la institución
   * Solo el administrador puede ver todos los usuarios
   *
   * @param request Solicitud HTTP
   * @returns Lista de usuarios
   *
   * @example
   * GET /usuarios
   * Authorization: Bearer <token>
   */
  @Get()
  @Roles('ADMINISTRADOR')
  async obtenerTodos(@Request() request: any) {
    return await this.usuariosService.obtenerTodos(
      request.user.institucionId,
    );
  }

  /**
   * Obtener un usuario por ID
   * El usuario solo puede ver sus propios datos, el administrador puede ver cualquiera
   *
   * @param id ID del usuario
   * @param request Solicitud HTTP
   * @returns Usuario encontrado
   *
   * @example
   * GET /usuarios/user-123
   * Authorization: Bearer <token>
   */
  @Get(':id')
  async obtenerPorId(@Param('id') id: string, @Request() request: any) {
    // Verificar que el usuario solo vea sus propios datos o sea administrador
    if (request.user.id !== id && request.user.rol !== Rol.ADMINISTRADOR) {
      throw new Error('No tienes permiso para ver este usuario');
    }

    return await this.usuariosService.obtenerPorId(id);
  }

  /**
   * Actualizar un usuario
   * El usuario puede actualizar sus propios datos, el administrador puede actualizar cualquiera
   *
   * @param id ID del usuario
   * @param dto Datos a actualizar
   * @param request Solicitud HTTP
   * @returns Usuario actualizado
   *
   * @example
   * PUT /usuarios/user-123
   * Authorization: Bearer <token>
   * {
   *   "nombre": "Juan Carlos",
   *   "email": "juancarlos@institucion.edu.co"
   * }
   */
  @Put(':id')
  async actualizar(
    @Param('id') id: string,
    @Body() dto: UpdateUsuarioDto,
    @Request() request: any,
  ) {
    // Verificar que el usuario solo actualice sus datos o sea administrador
    if (request.user.id !== id && request.user.rol !== Rol.ADMINISTRADOR) {
      throw new Error('No tienes permiso para actualizar este usuario');
    }

    return await this.usuariosService.actualizar(id, dto);
  }

  /**
   * Eliminar un usuario
   * Solo el administrador puede eliminar usuarios
   *
   * @param id ID del usuario
   *
   * @example
   * DELETE /usuarios/user-123
   * Authorization: Bearer <token>
   */
  @Delete(':id')
  @Roles('ADMINISTRADOR')
  async eliminar(@Param('id') id: string) {
    await this.usuariosService.eliminar(id);
    return { mensaje: 'Usuario eliminado correctamente' };
  }
}
