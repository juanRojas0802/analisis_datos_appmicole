// Archivo: src/modules/intervenciones/services/intervenciones.service.ts
// Descripción: Servicio de intervenciones

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import {
  CreateIntervencionDto,
  UpdateIntervencionDto,
} from '../dto';

/**
 * Servicio de intervenciones
 * Maneja el registro y seguimiento de intervenciones para prevenir la deserción
 */
@Injectable()
export class IntervencionesService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(private prismaService: PrismaService) {}

  /**
   * Crea una nueva intervención
   */
  async crearIntervencion(
    dto: CreateIntervencionDto,
    usuarioId: string,
  ) {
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

    // Crear intervención
    return await this.prismaService.intervencion.create({
      data: {
        descripcion: dto.descripcion,
        tipo: dto.tipo,
        observaciones: dto.observaciones,
        estudianteId: dto.estudianteId,
        usuarioId,
        anioLectivoId: dto.anioLectivoId,
      },
      include: {
        estudiante: true,
        usuario: { select: { id: true, nombre: true, apellido: true, email: true, rol: true } },
        anioLectivo: true,
      },
    });
  }

  /**
   * Obtiene todas las intervenciones de una institución
   */
  async obtenerIntervenciones(institucionId: string) {
    return await this.prismaService.intervencion.findMany({
      where: {
        estudiante: { institucionId },
      },
      include: {
        estudiante: true,
        usuario: { select: { id: true, nombre: true, apellido: true, email: true } },
        anioLectivo: true,
      },
      orderBy: { fechaCreacion: 'desc' },
    });
  }

  /**
   * Obtiene las intervenciones de un estudiante
   */
  async obtenerIntervencionesEstudiante(estudianteId: string) {
    return await this.prismaService.intervencion.findMany({
      where: { estudianteId },
      include: {
        usuario: { select: { id: true, nombre: true, apellido: true, email: true } },
        estudiante: true,
      },
      orderBy: { fechaCreacion: 'desc' },
    });
  }

  /**
   * Obtiene las intervenciones de un usuario (docente que las registró)
   */
  async obtenerIntervencionesUsuario(usuarioId: string) {
    return await this.prismaService.intervencion.findMany({
      where: { usuarioId },
      include: {
        estudiante: true,
        usuario: { select: { id: true, nombre: true, apellido: true } },
      },
      orderBy: { fechaCreacion: 'desc' },
    });
  }

  /**
   * Obtiene una intervención por ID
   */
  async obtenerIntervencionPorId(id: string) {
    const intervencion = await this.prismaService.intervencion.findUnique({
      where: { id },
      include: {
        estudiante: true,
        usuario: { select: { id: true, nombre: true, apellido: true, email: true, rol: true } },
        anioLectivo: true,
      },
    });

    if (!intervencion) {
      throw new NotFoundException('Intervención');
    }

    return intervencion;
  }

  /**
   * Actualiza una intervención
   */
  async actualizarIntervencion(
    id: string,
    dto: UpdateIntervencionDto,
  ) {
    // Verificar que existe
    const intervencion = await this.prismaService.intervencion.findUnique({
      where: { id },
    });

    if (!intervencion) {
      throw new NotFoundException('Intervención');
    }

    // Actualizar intervención
    return await this.prismaService.intervencion.update({
      where: { id },
      data: {
        ...(dto.descripcion !== undefined && { descripcion: dto.descripcion }),
        ...(dto.tipo !== undefined && { tipo: dto.tipo }),
        ...(dto.observaciones !== undefined && { observaciones: dto.observaciones }),
        ...(dto.resultado !== undefined && { resultado: dto.resultado }),
      },
      include: {
        estudiante: true,
        usuario: { select: { id: true, nombre: true, apellido: true } },
      },
    });
  }

  /**
   * Obtiene estadísticas de intervenciones
   */
  async obtenerEstadisticasIntervenciones(institucionId: string) {
    const totalIntervenciones = await this.prismaService.intervencion.count({
      where: {
        estudiante: { institucionId },
      },
    });

    const intervencionesCompletadas = await this.prismaService.intervencion.count({
      where: {
        estudiante: { institucionId },
        resultado: 'COMPLETADA',
      },
    });

    const intervencionesPendientes = await this.prismaService.intervencion.count({
      where: {
        estudiante: { institucionId },
        resultado: 'PENDIENTE',
      },
    });

    const intervencionesPorTipo = await this.prismaService.intervencion.groupBy({
      by: ['tipo'],
      where: {
        estudiante: { institucionId },
      },
      _count: true,
    });

    return {
      totalIntervenciones,
      intervencionesCompletadas,
      intervencionesPendientes,
      intervencionesPorTipo,
    };
  }

  /**
   * Marca una intervención como completada
   */
  async marcarCompletada(id: string, observaciones: string = '') {
    const intervencion = await this.prismaService.intervencion.findUnique({
      where: { id },
    });

    if (!intervencion) {
      throw new NotFoundException('Intervención');
    }

    return await this.prismaService.intervencion.update({
      where: { id },
      data: {
        resultado: 'COMPLETADA',
        observaciones: observaciones || intervencion.observaciones,
      },
    });
  }
}
