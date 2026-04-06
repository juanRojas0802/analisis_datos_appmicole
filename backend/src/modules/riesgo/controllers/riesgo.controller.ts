// Archivo: src/modules/riesgo/controllers/riesgo.controller.ts
// Descripción: Controlador de riesgo

import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { Roles } from '@modules/auth/decorators';
import { Rol } from '@prisma/client';
import { RiesgoService } from '../services';
import {
  CreateComponenteDto,
  CreateVariableDto,
  CreateValorVariableDto,
} from '../dto';

/**
 * Controlador de riesgo
 * Maneja componentes, variables y valores de riesgo
 */
@Controller('riesgo')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RiesgoController {
  /**
   * Constructor que inyecta el servicio de riesgo
   */
  constructor(private riesgoService: RiesgoService) {}

  // ========== COMPONENTES ==========

  /**
   * Crear un componente de riesgo
   */
  @Post('componentes')
  @Roles('ADMINISTRADOR')
  async crearComponente(
    @Body() dto: CreateComponenteDto,
    @Request() request: any,
  ) {
    return await this.riesgoService.crearComponente(
      dto,
      request.user.institucionId,
    );
  }

  /**
   * Obtener todos los componentes
   */
  @Get('componentes')
  async obtenerComponentes(@Request() request: any) {
    return await this.riesgoService.obtenerComponentes(
      request.user.institucionId,
    );
  }

  /**
   * Obtener un componente por ID
   */
  @Get('componentes/:id')
  async obtenerComponentePorId(@Param('id') id: string) {
    return await this.riesgoService.obtenerComponentePorId(id);
  }

  // ========== VARIABLES ==========

  /**
   * Crear una variable de riesgo
   */
  @Post('variables')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async crearVariable(
    @Body() dto: CreateVariableDto,
    @Request() request: any,
  ) {
    return await this.riesgoService.crearVariable(
      dto,
      request.user.institucionId,
    );
  }

  /**
   * Obtener todas las variables
   */
  @Get('variables')
  async obtenerVariables(@Request() request: any) {
    return await this.riesgoService.obtenerVariables(
      request.user.institucionId,
    );
  }

  /**
   * Obtener variables de un componente
   */
  @Get('componentes/:componenteId/variables')
  async obtenerVariablesPorComponente(
    @Param('componenteId') componenteId: string,
  ) {
    return await this.riesgoService.obtenerVariablesPorComponente(componenteId);
  }

  /**
   * Obtener una variable por ID
   */
  @Get('variables/:id')
  async obtenerVariablePorId(@Param('id') id: string) {
    return await this.riesgoService.obtenerVariablePorId(id);
  }

  // ========== VALORES DE VARIABLES ==========

  /**
   * Registrar valor de una variable en un estudiante
   */
  @Post('valores')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR', 'DOCENTE')
  async registrarValorVariable(
    @Body() dto: CreateValorVariableDto,
    @Request() request: any,
  ) {
    return await this.riesgoService.registrarValorVariable(
      dto,
      request.user.id,
    );
  }

  /**
   * Obtener valores de un estudiante
   */
  @Get('estudiantes/:estudianteId/valores/:añoLectivoId')
  async obtenerValoresEstudiante(
    @Param('estudianteId') estudianteId: string,
    @Param('añoLectivoId') añoLectivoId: string,
  ) {
    return await this.riesgoService.obtenerValoresEstudiante(
      estudianteId,
      añoLectivoId,
    );
  }

  /**
   * Calcular riesgo de un estudiante
   */
  @Get('estudiantes/:estudianteId/riesgo/:añoLectivoId')
  async calcularRiesgo(
    @Param('estudianteId') estudianteId: string,
    @Param('añoLectivoId') añoLectivoId: string,
  ) {
    return await this.riesgoService.calcularRiesgoEstudiante(
      estudianteId,
      añoLectivoId,
    );
  }
}
