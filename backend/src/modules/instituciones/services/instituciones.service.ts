// Archivo: src/modules/instituciones/services/instituciones.service.ts
// Descripción: Servicio de instituciones

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { CreateInstitucionDto, UpdateInstitucionDto } from '../dto';

/**
 * Servicio de instituciones
 * CRUD completo para gestionar instituciones educativas
 */
@Injectable()
export class InstitucionesService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(private prismaService: PrismaService) {}

  /**
   * Crea una nueva institución
   * @param dto Datos de la institución
   * @returns Institución creada
   * @throws ConflictException si el nombre ya existe
   */
  async crear(dto: CreateInstitucionDto) {
    // Verificar que el nombre no exista
    const institucionExistente = await this.prismaService.institucion.findUnique({
      where: { nombre: dto.nombre },
    });

    if (institucionExistente) {
      throw new ConflictException('El nombre de la institución ya está registrado');
    }

    // Crear institución
    const institucion = await this.prismaService.institucion.create({
      data: {
        nombre: dto.nombre,
        codigoDane: dto.codigoDane,
        tipo: dto.tipo,
        direccion: dto.direccion,
        telefono: dto.telefono,
        activa: true,
      },
    });

    return institucion;
  }

  /**
   * Obtiene todas las instituciones
   * @returns Lista de instituciones
   */
  async obtenerTodas() {
    return await this.prismaService.institucion.findMany({
      where: { activa: true },
      orderBy: { fechaCreacion: 'desc' },
    });
  }

  /**
   * Obtiene una institución por ID
   * @param id ID de la institución
   * @returns Institución encontrada
   * @throws NotFoundException si no existe
   */
  async obtenerPorId(id: string) {
    const institucion = await this.prismaService.institucion.findUnique({
      where: { id },
      include: {
        usuarios: { select: { id: true, nombre: true, apellido: true, email: true, rol: true } },
        estudiantes: { select: { id: true, nombre: true, apellido: true, documento: true } },
        cursos: { include: { grado: true } },
      },
    });

    if (!institucion) {
      throw new NotFoundException('Institución');
    }

    return institucion;
  }

  /**
   * Actualiza una institución
   * @param id ID de la institución
   * @param dto Datos a actualizar
   * @returns Institución actualizada
   * @throws NotFoundException si no existe
   */
  async actualizar(id: string, dto: UpdateInstitucionDto) {
    // Verificar que existe
    const institucionExistente = await this.prismaService.institucion.findUnique({
      where: { id },
    });

    if (!institucionExistente) {
      throw new NotFoundException('Institución');
    }

    // Si se intenta cambiar el nombre, verificar que no exista
    if (dto.nombre && dto.nombre !== institucionExistente.nombre) {
      const otraInstitucion = await this.prismaService.institucion.findUnique({
        where: { nombre: dto.nombre },
      });

      if (otraInstitucion) {
        throw new ConflictException('El nombre de la institución ya está registrado');
      }
    }

    // Actualizar institución
    return await this.prismaService.institucion.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.codigoDane !== undefined && { codigoDane: dto.codigoDane }),
        ...(dto.tipo !== undefined && { tipo: dto.tipo }),
        ...(dto.direccion !== undefined && { direccion: dto.direccion }),
        ...(dto.telefono !== undefined && { telefono: dto.telefono }),
        ...(dto.activa !== undefined && { activa: dto.activa }),
      },
    });
  }

  /**
   * Elimina una institución
   * @param id ID de la institución
   * @throws NotFoundException si no existe
   */
  async eliminar(id: string) {
    // Verificar que existe
    const institucion = await this.prismaService.institucion.findUnique({
      where: { id },
    });

    if (!institucion) {
      throw new NotFoundException('Institución');
    }

    // Desactivar institución en lugar de eliminarla
    await this.prismaService.institucion.update({
      where: { id },
      data: { activa: false },
    });
  }
}
