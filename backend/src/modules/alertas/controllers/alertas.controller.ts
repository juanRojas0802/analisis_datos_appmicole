// Archivo: src/modules/alertas/controllers/alertas.controller.ts
// Descripción: Controlador de alertas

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
import { AlertasService } from '../services';
import { CreateAlertaDto } from '../dto';

/**
 * Controlador de alertas
 * Maneja alertas de riesgo de deserción
 */
@Controller('alertas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AlertasController {
  /**
   * Constructor que inyecta el servicio de alertas
   */
  constructor(private alertasService: AlertasService) {}

  /**
   * Crear una nueva alerta
   */
  @Post()
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async crearAlerta(@Body() dto: CreateAlertaDto) {
    return await this.alertasService.crearAlerta(dto);
  }

  /**
   * Obtener todas las alertas activas
   */
  @Get()
  async obtenerAlertasActivas(@Request() request: any) {
    return await this.alertasService.obtenerAlertasActivas(
      request.user.institucionId,
    );
  }

  /**
   * Obtener alertas de un estudiante
   */
  @Get('estudiante/:estudianteId')
  async obtenerAlertasEstudiante(@Param('estudianteId') estudianteId: string) {
    return await this.alertasService.obtenerAlertasEstudiante(estudianteId);
  }

  /**
   * Obtener una alerta por ID
   */
  @Get(':id')
  async obtenerAlertaPorId(@Param('id') id: string) {
    return await this.alertasService.obtenerAlertaPorId(id);
  }

  /**
   * Cerrar una alerta
   */
  @Put(':id/cerrar')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async cerrarAlerta(@Param('id') id: string) {
    return await this.alertasService.cerrarAlerta(id);
  }

  /**
   * Obtener estadísticas de alertas
   */
  @Get('estadisticas/resumen')
  async obtenerEstadisticas(@Request() request: any) {
    return await this.alertasService.obtenerEstadisticasAlertas(
      request.user.institucionId,
    );
  }
}
