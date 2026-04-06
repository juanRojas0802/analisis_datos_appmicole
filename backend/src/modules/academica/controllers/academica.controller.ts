// Archivo: src/modules/academica/controllers/academica.controller.ts
// Descripción: Controlador académico

import {
  Controller,
  Post,
  Get,
  Put,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { Roles } from '@modules/auth/decorators';
import { Rol } from '@prisma/client';
import { AcademicaService } from '../services';
import {
  CreateGradoDto,
  CreateCursoDto,
  CreateAnioLectivoDto,
} from '../dto';

/**
 * Controlador académico
 * Maneja grados, cursos y años lectivos
 */
@Controller('academica')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AcademicaController {
  /**
   * Constructor que inyecta el servicio académico
   */
  constructor(private academicaService: AcademicaService) {}

  // ========== GRADOS ==========

  /**
   * Crear un nuevo grado
   */
  @Post('grados')
  @Roles('ADMINISTRADOR')
  async crearGrado(@Body() dto: CreateGradoDto, @Request() request: any) {
    return await this.academicaService.crearGrado(
      dto,
      request.user.institucionId,
    );
  }

  /**
   * Obtener todos los grados
   */
  @Get('grados')
  async obtenerGrados(@Request() request: any) {
    return await this.academicaService.obtenerGrados(
      request.user.institucionId,
    );
  }

  /**
   * Obtener un grado por ID
   */
  @Get('grados/:id')
  async obtenerGradoPorId(@Param('id') id: string) {
    return await this.academicaService.obtenerGradoPorId(id);
  }

  // ========== CURSOS ==========

  /**
   * Crear un nuevo curso
   */
  @Post('cursos')
  @Roles('ADMINISTRADOR')
  async crearCurso(@Body() dto: CreateCursoDto, @Request() request: any) {
    return await this.academicaService.crearCurso(
      dto,
      request.user.institucionId,
    );
  }

  /**
   * Obtener todos los cursos
   */
  @Get('cursos')
  async obtenerCursos(@Request() request: any) {
    return await this.academicaService.obtenerCursos(
      request.user.institucionId,
    );
  }

  /**
   * Obtener un curso por ID
   */
  @Get('cursos/:id')
  async obtenerCursoPorId(@Param('id') id: string) {
    return await this.academicaService.obtenerCursoPorId(id);
  }

  /**
   * Actualizar un curso
   */
  @Put('cursos/:id')
  @Roles('ADMINISTRADOR')
  async actualizarCurso(
    @Param('id') id: string,
    @Body() body: { nombre: string },
  ) {
    return await this.academicaService.actualizarCurso(id, body.nombre);
  }

  // ========== AÑOS LECTIVOS ==========

  /**
   * Crear un nuevo año lectivo
   */
  @Post('anos-lectivos')
  @Roles('ADMINISTRADOR')
  async crearAnioLectivo(
    @Body() dto: CreateAnioLectivoDto,
    @Request() request: any,
  ) {
    return await this.academicaService.crearAnioLectivo(
      dto,
      request.user.institucionId,
    );
  }

  /**
   * Obtener todos los años lectivos
   */
  @Get('anos-lectivos')
  async obtenerAniosLectivos(@Request() request: any) {
    return await this.academicaService.obtenerAniosLectivos(
      request.user.institucionId,
    );
  }

  /**
   * Obtener el año lectivo activo
   */
  @Get('anos-lectivos/activo')
  async obtenerAnioLectivoActivo(@Request() request: any) {
    return await this.academicaService.obtenerAnioLectivoActivo(
      request.user.institucionId,
    );
  }

  /**
   * Obtener un año lectivo por ID
   */
  @Get('anos-lectivos/:id')
  async obtenerAnioLectivoPorId(@Param('id') id: string) {
    return await this.academicaService.obtenerAnioLectivoPorId(id);
  }

  /**
   * Actualizar un año lectivo
   */
  @Put('anos-lectivos/:id')
  @Roles('ADMINISTRADOR')
  async actualizarAnioLectivo(
    @Param('id') id: string,
    @Body() dto: Partial<CreateAnioLectivoDto>,
  ) {
    return await this.academicaService.actualizarAnioLectivo(id, dto);
  }
}
