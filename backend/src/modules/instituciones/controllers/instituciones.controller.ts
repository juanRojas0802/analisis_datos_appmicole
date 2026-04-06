// Archivo: src/modules/instituciones/controllers/instituciones.controller.ts
// Descripción: Controlador de instituciones

import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { Roles } from '@modules/auth/decorators';
import { Rol } from '@/types/enums';
import { InstitucionesService } from '../services';
import { CreateInstitucionDto, UpdateInstitucionDto } from '../dto';

/**
 * Controlador de instituciones
 * Maneja las operaciones CRUD de instituciones
 *
 * Rutas:
 * - POST /instituciones - Crear institución
 * - GET /instituciones - Obtener todas las instituciones
 * - GET /instituciones/:id - Obtener institución por ID
 * - PUT /instituciones/:id - Actualizar institución
 * - DELETE /instituciones/:id - Eliminar institución
 */
@Controller('instituciones')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InstitucionesController {
  /**
   * Constructor que inyecta el servicio de instituciones
   */
  constructor(private institucionesService: InstitucionesService) {}

  /**
   * Crear una nueva institución
   * Solo el administrador puede crear instituciones
   *
   * @param dto Datos de la institución
   * @returns Institución creada
   */
  @Post()
  @Roles('ADMINISTRADOR')
  async crear(@Body() dto: CreateInstitucionDto) {
    return await this.institucionesService.crear(dto);
  }

  /**
   * Obtener todas las instituciones
   * Solo el administrador puede ver todas las instituciones
   *
   * @returns Lista de instituciones
   */
  @Get()
  @Roles('ADMINISTRADOR')
  async obtenerTodas() {
    return await this.institucionesService.obtenerTodas();
  }

  /**
   * Obtener una institución por ID
   *
   * @param id ID de la institución
   * @returns Institución encontrada
   */
  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    return await this.institucionesService.obtenerPorId(id);
  }

  /**
   * Actualizar una institución
   * Solo el administrador puede actualizar instituciones
   *
   * @param id ID de la institución
   * @param dto Datos a actualizar
   * @returns Institución actualizada
   */
  @Put(':id')
  @Roles('ADMINISTRADOR')
  async actualizar(
    @Param('id') id: string,
    @Body() dto: UpdateInstitucionDto,
  ) {
    return await this.institucionesService.actualizar(id, dto);
  }

  /**
   * Eliminar una institución
   * Solo el administrador puede eliminar instituciones
   *
   * @param id ID de la institución
   */
  @Delete(':id')
  @Roles('ADMINISTRADOR')
  async eliminar(@Param('id') id: string) {
    await this.institucionesService.eliminar(id);
    return { mensaje: 'Institución eliminada correctamente' };
  }
}
