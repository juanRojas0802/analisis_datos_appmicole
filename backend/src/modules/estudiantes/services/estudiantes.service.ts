// Archivo: src/modules/estudiantes/services/estudiantes.service.ts
// Descripción: Servicio de estudiantes

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import {
  CreateEstudianteDto,
  UpdateEstudianteDto,
  CreateAcudienteDto,
} from '../dto';

/**
 * Servicio de estudiantes
 * CRUD completo para gestionar estudiantes y acudientes
 */
@Injectable()
export class EstudiantesService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(private prismaService: PrismaService) {}

  // ========== OPERACIONES CON ESTUDIANTES ==========

  /**
   * Crea un nuevo estudiante
   * @param dto Datos del estudiante
   * @param institucionId ID de la institución
   * @returns Estudiante creado
   * @throws ConflictException si el documento ya existe
   */
  async crearEstudiante(dto: CreateEstudianteDto, institucionId: string) {
    // Verificar que el curso existe
    const curso = await this.prismaService.curso.findUnique({
      where: { id: dto.cursoId },
    });

    if (!curso) {
      throw new NotFoundException('Curso');
    }

    // Usar la institución del curso como fuente de verdad si no se especificó
    const instId = institucionId || curso.institucionId;

    // Verificar que el documento no exista en la institución
    const estudianteExistente = await this.prismaService.estudiante.findUnique({
      where: { documento_institucionId: { documento: dto.documento, institucionId: instId } },
    });

    if (estudianteExistente) {
      throw new ConflictException(
        'El documento del estudiante ya está registrado en esta institución',
      );
    }

    // Crear estudiante
    return await this.prismaService.estudiante.create({
      data: {
        nombre: dto.nombre,
        apellido: dto.apellido,
        documento: dto.documento,
        fechaNacimiento: new Date(dto.fechaNacimiento),
        sexo: dto.sexo,
        institucionId: instId,
        cursoId: dto.cursoId,
        activo: true,
      },
      include: { curso: { include: { grado: true } } },
    });
  }

  /**
   * Obtiene todos los estudiantes, opcionalmente filtrados por institución.
   * Si no se indica institucionId, devuelve todos (para ADMINISTRADOR).
   * @param institucionId ID de la institución (opcional)
   * @returns Lista de estudiantes
   */
  async obtenerTodos(institucionId?: string) {
    return await this.prismaService.estudiante.findMany({
      where: {
        ...(institucionId ? { institucionId } : {}),
        activo: true,
      },
      include: {
        curso: { include: { grado: true } },
        acudientes: true,
        institucion: { select: { id: true, nombre: true, tipo: true } },
      },
      orderBy: [{ institucion: { nombre: 'asc' } }, { nombre: 'asc' }],
    });
  }

  /**
   * Obtiene los estudiantes de un curso
   * @param cursoId ID del curso
   * @returns Lista de estudiantes del curso
   */
  async obtenerPorCurso(cursoId: string) {
    return await this.prismaService.estudiante.findMany({
      where: { cursoId, activo: true },
      include: { acudientes: true },
      orderBy: { nombre: 'asc' },
    });
  }

  /**
   * Obtiene un estudiante por ID
   * @param id ID del estudiante
   * @returns Estudiante encontrado
   * @throws NotFoundException si no existe
   */
  async obtenerPorId(id: string) {
    const estudiante = await this.prismaService.estudiante.findUnique({
      where: { id },
      include: {
        curso: { include: { grado: true } },
        acudientes: true,
        valoresVariables: {
          include: { variable: true, anioLectivo: true },
        },
        alertas: { include: { variable: true, nivelRiesgo: true } },
        intervenciones: { include: { usuario: true } },
      },
    });

    if (!estudiante) {
      throw new NotFoundException('Estudiante');
    }

    return estudiante;
  }

  /**
   * Actualiza un estudiante
   * @param id ID del estudiante
   * @param dto Datos a actualizar
   * @returns Estudiante actualizado
   * @throws NotFoundException si no existe
   */
  async actualizarEstudiante(id: string, dto: UpdateEstudianteDto) {
    // Verificar que existe
    const estudianteActual = await this.prismaService.estudiante.findUnique({
      where: { id },
    });

    if (!estudianteActual) {
      throw new NotFoundException('Estudiante');
    }

    // Actualizar estudiante
    return await this.prismaService.estudiante.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.apellido !== undefined && { apellido: dto.apellido }),
        ...(dto.documento !== undefined && { documento: dto.documento }),
        ...(dto.fechaNacimiento !== undefined && {
          fechaNacimiento: new Date(dto.fechaNacimiento),
        }),
        ...(dto.sexo !== undefined && { sexo: dto.sexo }),
        ...(dto.cursoId !== undefined && { cursoId: dto.cursoId }),
        ...(dto.institucionId !== undefined && { institucionId: dto.institucionId }),
        ...(dto.activo !== undefined && { activo: dto.activo }),
      },
      include: { curso: { include: { grado: true } }, acudientes: true },
    });
  }

  /**
   * Elimina un estudiante
   * @param id ID del estudiante
   * @throws NotFoundException si no existe
   */
  async eliminarEstudiante(id: string) {
    // Verificar que existe
    const estudiante = await this.prismaService.estudiante.findUnique({
      where: { id },
    });

    if (!estudiante) {
      throw new NotFoundException('Estudiante');
    }

    // Desactivar estudiante (soft delete)
    await this.prismaService.estudiante.update({
      where: { id },
      data: { activo: false },
    });
  }

  // ========== OPERACIONES CON ACUDIENTES ==========

  /**
   * Agrega un acudiente a un estudiante
   * @param estudianteId ID del estudiante
   * @param dto Datos del acudiente
   * @returns Acudiente creado
   */
  async crearAcudiente(estudianteId: string, dto: CreateAcudienteDto) {
    // Verificar que el estudiante existe
    const estudiante = await this.prismaService.estudiante.findUnique({
      where: { id: estudianteId },
    });

    if (!estudiante) {
      throw new NotFoundException('Estudiante');
    }

    // Crear acudiente
    return await this.prismaService.acudiente.create({
      data: {
        nombre: dto.nombre,
        apellido: dto.apellido,
        telefono: dto.telefono,
        email: dto.email,
        parentesco: dto.parentesco,
        direccion: dto.direccion,
        estudianteId,
        activo: true,
      },
    });
  }

  /**
   * Obtiene los acudientes de un estudiante
   * @param estudianteId ID del estudiante
   * @returns Lista de acudientes
   */
  async obtenerAcudientes(estudianteId: string) {
    return await this.prismaService.acudiente.findMany({
      where: { estudianteId, activo: true },
    });
  }

  /**
   * Actualiza un acudiente
   * @param acudienteId ID del acudiente
   * @param dto Datos a actualizar
   * @returns Acudiente actualizado
   */
  async actualizarAcudiente(
    acudienteId: string,
    dto: Partial<CreateAcudienteDto>,
  ) {
    // Verificar que existe
    const acudiente = await this.prismaService.acudiente.findUnique({
      where: { id: acudienteId },
    });

    if (!acudiente) {
      throw new NotFoundException('Acudiente');
    }

    // Actualizar acudiente
    return await this.prismaService.acudiente.update({
      where: { id: acudienteId },
      data: dto,
    });
  }

  /**
   * Elimina un acudiente
   * @param acudienteId ID del acudiente
   */
  async eliminarAcudiente(acudienteId: string) {
    // Verificar que existe
    const acudiente = await this.prismaService.acudiente.findUnique({
      where: { id: acudienteId },
    });

    if (!acudiente) {
      throw new NotFoundException('Acudiente');
    }

    // Desactivar acudiente (soft delete)
    await this.prismaService.acudiente.update({
      where: { id: acudienteId },
      data: { activo: false },
    });
  }
}
