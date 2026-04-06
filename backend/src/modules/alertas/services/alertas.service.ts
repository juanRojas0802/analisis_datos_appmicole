// Archivo: src/modules/alertas/services/alertas.service.ts
// Descripción: Servicio de alertas

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { CreateAlertaDto } from '../dto';

/**
 * Servicio de alertas
 * Maneja la creación y gestión de alertas de riesgo
 */
@Injectable()
export class AlertasService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(private prismaService: PrismaService) {}

  /**
   * Crea una nueva alerta
   */
  async crearAlerta(dto: CreateAlertaDto) {
    // Verificar que el estudiante existe
    const estudiante = await this.prismaService.estudiante.findUnique({
      where: { id: dto.estudianteId },
    });

    if (!estudiante) {
      throw new NotFoundException('Estudiante');
    }

    // Verificar que la variable existe
    const variable = await this.prismaService.variableRiesgo.findUnique({
      where: { id: dto.variableId },
    });

    if (!variable) {
      throw new NotFoundException('Variable de riesgo');
    }

    // Verificar que el nivel existe
    const nivel = await this.prismaService.nivelRiesgo.findUnique({
      where: { id: dto.nivelRiesgoId },
    });

    if (!nivel) {
      throw new NotFoundException('Nivel de riesgo');
    }

    // Verificar que el año lectivo existe
    const anoLectivo = await this.prismaService.anioLectivo.findUnique({
      where: { id: dto.anioLectivoId },
    });

    if (!anoLectivo) {
      throw new NotFoundException('Año lectivo');
    }

    // Crear alerta
    return await this.prismaService.alerta.create({
      data: {
        descripcion: dto.descripcion,
        estudianteId: dto.estudianteId,
        variableId: dto.variableId,
        nivelRiesgoId: dto.nivelRiesgoId,
        anioLectivoId: dto.anioLectivoId,
        activa: true,
      },
      include: {
        estudiante: true,
        variable: { include: { componente: true } },
        nivelRiesgo: true,
      },
    });
  }

  /**
   * Obtiene todas las alertas activas de una institución
   */
  async obtenerAlertasActivas(institucionId: string) {
    return await this.prismaService.alerta.findMany({
      where: {
        estudiante: { institucionId },
        activa: true,
      },
      include: {
        estudiante: { include: { curso: { include: { grado: true } } } },
        variable: { include: { componente: true } },
        nivelRiesgo: true,
      },
      orderBy: { fechaCreacion: 'desc' },
    });
  }

  /**
   * Obtiene las alertas de un estudiante
   */
  async obtenerAlertasEstudiante(estudianteId: string) {
    return await this.prismaService.alerta.findMany({
      where: { estudianteId },
      include: {
        variable: { include: { componente: true } },
        nivelRiesgo: true,
      },
      orderBy: { fechaCreacion: 'desc' },
    });
  }

  /**
   * Obtiene una alerta por ID
   */
  async obtenerAlertaPorId(id: string) {
    const alerta = await this.prismaService.alerta.findUnique({
      where: { id },
      include: {
        estudiante: true,
        variable: { include: { componente: true } },
        nivelRiesgo: true,
      },
    });

    if (!alerta) {
      throw new NotFoundException('Alerta');
    }

    return alerta;
  }

  /**
   * Cierra una alerta
   */
  async cerrarAlerta(id: string) {
    const alerta = await this.prismaService.alerta.findUnique({
      where: { id },
    });

    if (!alerta) {
      throw new NotFoundException('Alerta');
    }

    return await this.prismaService.alerta.update({
      where: { id },
      data: {
        activa: false,
        fechaCierre: new Date(),
      },
    });
  }

  /**
   * Obtiene estadísticas de alertas
   */
  async obtenerEstadisticasAlertas(institucionId: string) {
    const alertasActivas = await this.prismaService.alerta.count({
      where: {
        estudiante: { institucionId },
        activa: true,
      },
    });

    const alertasPorNivel = await this.prismaService.alerta.groupBy({
      by: ['nivelRiesgoId'],
      where: {
        estudiante: { institucionId },
        activa: true,
      },
      _count: true,
    });

    return {
      totalAlertasActivas: alertasActivas,
      alertasPorNivel,
    };
  }
}
