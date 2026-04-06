// Archivo: src/modules/riesgo/services/riesgo.service.ts
// Descripción: Servicio de riesgo

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import {
  CreateComponenteDto,
  CreateVariableDto,
  CreateValorVariableDto,
} from '../dto';

/**
 * Servicio de riesgo
 * Maneja componentes, variables y valores de riesgo
 */
@Injectable()
export class RiesgoService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(private prismaService: PrismaService) {}

  // ========== COMPONENTES DE RIESGO ==========

  /**
   * Crea un nuevo componente de riesgo
   */
  async crearComponente(dto: CreateComponenteDto, institucionId: string) {
    const componenteExistente = await this.prismaService.componenteRiesgo.findFirst({
      where: { nombre: dto.nombre, institucionId },
    });

    if (componenteExistente) {
      throw new ConflictException(
        'El componente ya existe en esta institución',
      );
    }

    return await this.prismaService.componenteRiesgo.create({
      data: {
        nombre: dto.nombre,
        descripcion: dto.descripcion,
        institucionId,
      },
    });
  }

  /**
   * Obtiene todos los componentes de una institución
   */
  async obtenerComponentes(institucionId: string) {
    return await this.prismaService.componenteRiesgo.findMany({
      where: { institucionId },
      include: { variables: true },
      orderBy: { nombre: 'asc' },
    });
  }

  /**
   * Obtiene un componente por ID
   */
  async obtenerComponentePorId(id: string) {
    const componente = await this.prismaService.componenteRiesgo.findUnique({
      where: { id },
      include: { variables: true },
    });

    if (!componente) {
      throw new NotFoundException('Componente de riesgo');
    }

    return componente;
  }

  // ========== VARIABLES DE RIESGO ==========

  /**
   * Crea una nueva variable de riesgo
   */
  async crearVariable(dto: CreateVariableDto, institucionId: string) {
    // Verificar que el componente existe
    const componente = await this.prismaService.componenteRiesgo.findUnique({
      where: { id: dto.componenteId },
    });

    if (!componente || componente.institucionId !== institucionId) {
      throw new NotFoundException('Componente de riesgo');
    }

    const variableExistente = await this.prismaService.variableRiesgo.findFirst({
      where: { nombre: dto.nombre, institucionId },
    });

    if (variableExistente) {
      throw new ConflictException(
        'La variable ya existe en esta institución',
      );
    }

    return await this.prismaService.variableRiesgo.create({
      data: {
        nombre: dto.nombre,
        descripcion: dto.descripcion,
        peso: dto.peso || 1.0,
        componenteId: dto.componenteId,
        institucionId,
        activa: true,
      },
      include: { componente: true },
    });
  }

  /**
   * Obtiene todas las variables de una institución
   */
  async obtenerVariables(institucionId: string) {
    return await this.prismaService.variableRiesgo.findMany({
      where: { institucionId },
      include: { componente: true },
      orderBy: { nombre: 'asc' },
    });
  }

  /**
   * Obtiene las variables de un componente
   */
  async obtenerVariablesPorComponente(componenteId: string) {
    return await this.prismaService.variableRiesgo.findMany({
      where: { componenteId },
      orderBy: { nombre: 'asc' },
    });
  }

  /**
   * Obtiene una variable por ID
   */
  async obtenerVariablePorId(id: string) {
    const variable = await this.prismaService.variableRiesgo.findUnique({
      where: { id },
      include: { componente: true },
    });

    if (!variable) {
      throw new NotFoundException('Variable de riesgo');
    }

    return variable;
  }

  // ========== VALORES DE VARIABLES ==========

  /**
   * Registra el valor de una variable en un estudiante
   */
  async registrarValorVariable(
    dto: CreateValorVariableDto,
    registradoPorId: string,
  ) {
    // Verificar que la variable existe
    const variable = await this.prismaService.variableRiesgo.findUnique({
      where: { id: dto.variableId },
    });

    if (!variable) {
      throw new NotFoundException('Variable de riesgo');
    }

    // Verificar que el estudiante existe
    const estudiante = await this.prismaService.estudiante.findUnique({
      where: { id: dto.estudianteId },
    });

    if (!estudiante) {
      throw new NotFoundException('Estudiante');
    }

    // Verificar que el año lectivo existe
    const anoLectivo = await this.prismaService.anioLectivo.findUnique({
      where: { id: dto.anioLectivoId },
    });

    if (!anoLectivo) {
      throw new NotFoundException('Año lectivo');
    }

    // Verificar que no existe un valor para esta combinación
    const valorExistente = await this.prismaService.valorVariableEstudiante.findUnique({
      where: {
        estudianteId_variableId_anioLectivoId: {
          estudianteId: dto.estudianteId,
          variableId: dto.variableId,
          anioLectivoId: dto.anioLectivoId,
        },
      },
    });

    if (valorExistente) {
      // Actualizar en lugar de crear
      return await this.prismaService.valorVariableEstudiante.update({
        where: { id: valorExistente.id },
        data: {
          valor: dto.valor,
          observaciones: dto.observaciones,
        },
        include: {
          variable: true,
          estudiante: true,
          anioLectivo: true,
        },
      });
    }

    // Crear nuevo valor
    return await this.prismaService.valorVariableEstudiante.create({
      data: {
        valor: dto.valor,
        observaciones: dto.observaciones,
        estudianteId: dto.estudianteId,
        variableId: dto.variableId,
        anioLectivoId: dto.anioLectivoId,
        registradoPorId,
      },
      include: {
        variable: true,
        estudiante: true,
        anioLectivo: true,
      },
    });
  }

  /**
   * Obtiene los valores de un estudiante
   */
  async obtenerValoresEstudiante(
    estudianteId: string,
    anioLectivoId: string,
  ) {
    return await this.prismaService.valorVariableEstudiante.findMany({
      where: { estudianteId, anioLectivoId },
      include: { variable: { include: { componente: true } } },
      orderBy: { fechaRegistro: 'desc' },
    });
  }

  /**
   * Calcula el riesgo de un estudiante
   * Promedia los valores ponderados por el peso de la variable
   */
  async calcularRiesgoEstudiante(
    estudianteId: string,
    anioLectivoId: string,
  ): Promise<{ puntaje: number; nivelRiesgo: string }> {
    const valores = await this.prismaService.valorVariableEstudiante.findMany({
      where: { estudianteId, anioLectivoId },
      include: { variable: true },
    });

    if (valores.length === 0) {
      return { puntaje: 0, nivelRiesgo: 'BAJO' };
    }

    // Calcular promedio ponderado
    const sumaPonderada = valores.reduce(
      (sum, valor) => sum + valor.valor * valor.variable.peso,
      0,
    );
    const sumaPesos = valores.reduce((sum, valor) => sum + valor.variable.peso, 0);
    const puntaje = sumaPonderada / sumaPesos;

    // Determinar nivel de riesgo
    let nivelRiesgo = 'BAJO';
    if (puntaje >= 75) nivelRiesgo = 'CRITICO';
    else if (puntaje >= 60) nivelRiesgo = 'ALTO';
    else if (puntaje >= 40) nivelRiesgo = 'MEDIO';

    return { puntaje: Math.round(puntaje * 100) / 100, nivelRiesgo };
  }
}
