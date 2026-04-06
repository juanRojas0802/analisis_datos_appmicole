// Archivo: src/modules/estudiantes/controllers/estudiantes.controller.ts
// Descripción: Controlador de estudiantes

import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { Roles } from '@modules/auth/decorators';
import { Rol } from 'src/types/enums';
import { EstudiantesService } from '../services';
import {
  CreateEstudianteDto,
  UpdateEstudianteDto,
  CreateAcudienteDto,
} from '../dto';

/**
 * Controlador de estudiantes
 * Maneja las operaciones CRUD de estudiantes y sus acudientes
 *
 * Rutas:
 * - POST /estudiantes - Crear estudiante
 * - GET /estudiantes - Obtener todos los estudiantes
 * - GET /estudiantes/:id - Obtener estudiante por ID
 * - PUT /estudiantes/:id - Actualizar estudiante
 * - DELETE /estudiantes/:id - Eliminar estudiante
 * - POST /estudiantes/:id/acudientes - Agregar acudiente
 * - GET /estudiantes/:id/acudientes - Obtener acudientes
 */
@Controller('estudiantes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EstudiantesController {
  /**
   * Constructor que inyecta el servicio de estudiantes
   */
  constructor(private estudiantesService: EstudiantesService) {}

  // ========== OPERACIONES CON ESTUDIANTES ==========

  /**
   * Crear un nuevo estudiante
   * Solo el administrador puede crear estudiantes
   *
   * @param dto Datos del estudiante
   * @param request Solicitud HTTP
   * @returns Estudiante creado
   */
  @Post()
  @Roles('ADMINISTRADOR')
  async crearEstudiante(
    @Body() dto: CreateEstudianteDto,
    @Request() request: any,
  ) {
    const institucionId = dto.institucionId || request.user.institucionId;
    return await this.estudiantesService.crearEstudiante(
      dto,
      institucionId,
    );
  }

  /**
   * Obtener todos los estudiantes.
   * ADMINISTRADOR: todos los estudiantes (sin filtro de institución), o filtrados por ?institucionId=
   * Otros roles: solo los de su institución.
   *
   * @param request Solicitud HTTP
   * @param institucionId Filtro opcional por institución (query param)
   * @returns Lista de estudiantes
   */
  @Get()
  async obtenerTodos(
    @Request() request: any,
    @Query('institucionId') institucionId?: string,
    @Query('cursoId') cursoId?: string,
  ) {
    // Filtrar por curso si se proporciona
    if (cursoId) {
      return await this.estudiantesService.obtenerPorCurso(cursoId);
    }

    const isAdmin = request.user.rol === 'ADMINISTRADOR';
    // Admin puede ver todos; si pasa ?institucionId filtra. No-admin sólo ve los suyos.
    const filterInstId = isAdmin
      ? (institucionId || undefined)
      : request.user.institucionId;

    return await this.estudiantesService.obtenerTodos(filterInstId);
  }

  /**
   * Obtener un estudiante por ID
   *
   * @param id ID del estudiante
   * @returns Estudiante encontrado
   */
  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    return await this.estudiantesService.obtenerPorId(id);
  }

  /**
   * Actualizar un estudiante
   * Solo el administrador puede actualizar estudiantes
   *
   * @param id ID del estudiante
   * @param dto Datos a actualizar
   * @returns Estudiante actualizado
   */
  @Put(':id')
  @Roles('ADMINISTRADOR')
  async actualizarEstudiante(
    @Param('id') id: string,
    @Body() dto: UpdateEstudianteDto,
  ) {
    return await this.estudiantesService.actualizarEstudiante(id, dto);
  }

  /**
   * Eliminar un estudiante
   * Solo el administrador puede eliminar estudiantes
   *
   * @param id ID del estudiante
   */
  @Delete(':id')
  @Roles('ADMINISTRADOR')
  async eliminarEstudiante(@Param('id') id: string) {
    await this.estudiantesService.eliminarEstudiante(id);
    return { mensaje: 'Estudiante eliminado correctamente' };
  }

  // ========== OPERACIONES CON ACUDIENTES ==========

  /**
   * Agregar un acudiente a un estudiante
   *
   * @param estudianteId ID del estudiante
   * @param dto Datos del acudiente
   * @returns Acudiente creado
   */
  @Post(':estudianteId/acudientes')
  @Roles('ADMINISTRADOR')
  async crearAcudiente(
    @Param('estudianteId') estudianteId: string,
    @Body() dto: CreateAcudienteDto,
  ) {
    return await this.estudiantesService.crearAcudiente(estudianteId, dto);
  }

  /**
   * Obtener los acudientes de un estudiante
   *
   * @param estudianteId ID del estudiante
   * @returns Lista de acudientes
   */
  @Get(':estudianteId/acudientes')
  async obtenerAcudientes(@Param('estudianteId') estudianteId: string) {
    return await this.estudiantesService.obtenerAcudientes(estudianteId);
  }

  /**
   * Actualizar un acudiente
   *
   * @param acudienteId ID del acudiente
   * @param dto Datos a actualizar
   * @returns Acudiente actualizado
   */
  @Put('acudientes/:acudienteId')
  @Roles('ADMINISTRADOR')
  async actualizarAcudiente(
    @Param('acudienteId') acudienteId: string,
    @Body() dto: Partial<CreateAcudienteDto>,
  ) {
    return await this.estudiantesService.actualizarAcudiente(
      acudienteId,
      dto,
    );
  }

  /**
   * Eliminar un acudiente
   *
   * @param acudienteId ID del acudiente
   */
  @Delete('acudientes/:acudienteId')
  @Roles('ADMINISTRADOR')
  async eliminarAcudiente(@Param('acudienteId') acudienteId: string) {
    await this.estudiantesService.eliminarAcudiente(acudienteId);
    return { mensaje: 'Acudiente eliminado correctamente' };
  }
}
