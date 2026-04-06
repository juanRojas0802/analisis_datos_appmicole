// Archivo: src/modules/intervenciones/controllers/intervenciones.controller.ts
// Descripción: Controlador de intervenciones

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
import { IntervencionesService } from '../services';
import {
  CreateIntervencionDto,
  UpdateIntervencionDto,
} from '../dto';

/**
 * Controlador de intervenciones
 * Maneja el registro y seguimiento de intervenciones
 */
@Controller('intervenciones')
@UseGuards(JwtAuthGuard, RolesGuard)
export class IntervencionesController {
  /**
   * Constructor que inyecta el servicio de intervenciones
   */
  constructor(private intervencionesService: IntervencionesService) {}

  /**
   * Crear una nueva intervención
   */
  @Post()
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR', 'DOCENTE')
  async crearIntervencion(
    @Body() dto: CreateIntervencionDto,
    @Request() request: any,
  ) {
    return await this.intervencionesService.crearIntervencion(
      dto,
      request.user.id,
    );
  }

  /**
   * Obtener todas las intervenciones
   */
  @Get()
  async obtenerIntervenciones(@Request() request: any) {
    return await this.intervencionesService.obtenerIntervenciones(
      request.user.institucionId,
    );
  }

  /**
   * Obtener intervenciones de un estudiante
   */
  @Get('estudiante/:estudianteId')
  async obtenerIntervencionesEstudiante(
    @Param('estudianteId') estudianteId: string,
  ) {
    return await this.intervencionesService.obtenerIntervencionesEstudiante(
      estudianteId,
    );
  }

  /**
   * Obtener intervenciones del usuario actual
   */
  @Get('mi-registro')
  async obtenerMisIntervenciones(@Request() request: any) {
    return await this.intervencionesService.obtenerIntervencionesUsuario(
      request.user.id,
    );
  }

  /**
   * Obtener una intervención por ID
   */
  @Get(':id')
  async obtenerIntervencionPorId(@Param('id') id: string) {
    return await this.intervencionesService.obtenerIntervencionPorId(id);
  }

  /**
   * Actualizar una intervención
   */
  @Put(':id')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR', 'DOCENTE')
  async actualizarIntervencion(
    @Param('id') id: string,
    @Body() dto: UpdateIntervencionDto,
  ) {
    return await this.intervencionesService.actualizarIntervencion(id, dto);
  }

  /**
   * Marcar una intervención como completada
   */
  @Put(':id/completar')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR', 'DOCENTE')
  async marcarCompletada(
    @Param('id') id: string,
    @Body() body: { observaciones?: string },
  ) {
    return await this.intervencionesService.marcarCompletada(
      id,
      body.observaciones,
    );
  }

  /**
   * Obtener estadísticas de intervenciones
   */
  @Get('estadisticas/resumen')
  async obtenerEstadisticas(@Request() request: any) {
    return await this.intervencionesService.obtenerEstadisticasIntervenciones(
      request.user.institucionId,
    );
  }
}
