// Archivo: src/modules/academica/services/academica.service.ts
// Descripción: Servicio académico

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import {
  CreateGradoDto,
  CreateCursoDto,
  CreateAnioLectivoDto,
} from '../dto';

/**
 * Servicio académico
 * Maneja grados, cursos y años lectivos
 */
@Injectable()
export class AcademicaService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(private prismaService: PrismaService) {}

  // ========== OPERACIONES CON GRADOS ==========

  /**
   * Crea un nuevo grado
   */
  async crearGrado(dto: CreateGradoDto, institucionId: string) {
    // Verificar que el grado no exista
    const gradoExistente = await this.prismaService.grado.findFirst({
      where: { numero: dto.numero, institucionId },
    });

    if (gradoExistente) {
      throw new ConflictException('El grado ya existe en esta institución');
    }

    return await this.prismaService.grado.create({
      data: {
        numero: dto.numero,
        nombreGrado: dto.nombreGrado,
        institucionId,
      },
    });
  }

  /**
   * Obtiene todos los grados de una institución
   */
  async obtenerGrados(institucionId: string) {
    return await this.prismaService.grado.findMany({
      where: { institucionId },
      include: { cursos: true },
      orderBy: { numero: 'asc' },
    });
  }

  /**
   * Obtiene un grado por ID
   */
  async obtenerGradoPorId(id: string) {
    const grado = await this.prismaService.grado.findUnique({
      where: { id },
      include: { cursos: { include: { estudiantes: true } } },
    });

    if (!grado) {
      throw new NotFoundException('Grado');
    }

    return grado;
  }

  // ========== OPERACIONES CON CURSOS ==========

  /**
   * Crea un nuevo curso
   */
  async crearCurso(dto: CreateCursoDto, institucionId: string) {
    // Verificar que el grado existe
    const grado = await this.prismaService.grado.findUnique({
      where: { id: dto.gradoId },
    });

    if (!grado || grado.institucionId !== institucionId) {
      throw new NotFoundException('Grado');
    }

    // Verificar que el curso no exista
    const cursoExistente = await this.prismaService.curso.findFirst({
      where: { nombre: dto.nombre, gradoId: dto.gradoId },
    });

    if (cursoExistente) {
      throw new ConflictException('El curso ya existe en este grado');
    }

    return await this.prismaService.curso.create({
      data: {
        nombre: dto.nombre,
        gradoId: dto.gradoId,
        institucionId,
      },
      include: { grado: true },
    });
  }

  /**
   * Obtiene todos los cursos de una institución
   */
  async obtenerCursos(institucionId: string) {
    return await this.prismaService.curso.findMany({
      where: { institucionId },
      include: { grado: true, estudiantes: true },
      orderBy: [{ grado: { numero: 'asc' } }, { nombre: 'asc' }],
    });
  }

  /**
   * Obtiene los cursos de un grado
   */
  async obtenerCursosPorGrado(gradoId: string) {
    return await this.prismaService.curso.findMany({
      where: { gradoId },
      include: { estudiantes: true },
      orderBy: { nombre: 'asc' },
    });
  }

  /**
   * Obtiene un curso por ID
   */
  async obtenerCursoPorId(id: string) {
    const curso = await this.prismaService.curso.findUnique({
      where: { id },
      include: {
        grado: true,
        estudiantes: true,
      },
    });

    if (!curso) {
      throw new NotFoundException('Curso');
    }

    return curso;
  }

  /**
   * Actualiza un curso
   */
  async actualizarCurso(id: string, nombre: string) {
    const curso = await this.prismaService.curso.findUnique({
      where: { id },
    });

    if (!curso) {
      throw new NotFoundException('Curso');
    }

    return await this.prismaService.curso.update({
      where: { id },
      data: { nombre },
      include: { grado: true },
    });
  }

  // ========== OPERACIONES CON ANOS LECTIVOS ==========

  /**
   * Crea un nuevo ano lectivo
   */
  async crearAnioLectivo(dto: CreateAnioLectivoDto, institucionId: string) {
    // Verificar que el ano no exista
    const anoExistente = await this.prismaService.anioLectivo.findFirst({
      where: { ano: dto.ano, institucionId },
    });

    if (anoExistente) {
      throw new ConflictException(
        'El ano lectivo ya existe en esta institucion',
      );
    }

    return await this.prismaService.anioLectivo.create({
      data: {
        ano: dto.ano,
        fechaInicio: new Date(dto.fechaInicio),
        fechaFin: new Date(dto.fechaFin),
        institucionId,
        activo: true,
      },
    });
  }

  /**
   * Obtiene todos los anos lectivos de una institucion
   */
  async obtenerAniosLectivos(institucionId: string) {
    return await this.prismaService.anioLectivo.findMany({
      where: { institucionId },
      orderBy: { ano: 'desc' },
    });
  }

  /**
   * Obtiene el ano lectivo activo
   */
  async obtenerAnioLectivoActivo(institucionId: string) {
    return await this.prismaService.anioLectivo.findFirst({
      where: { institucionId, activo: true },
    });
  }

  /**
   * Obtiene un ano lectivo por ID
   */
  async obtenerAnioLectivoPorId(id: string) {
    const ano = await this.prismaService.anioLectivo.findUnique({
      where: { id },
    });

    if (!ano) {
      throw new NotFoundException('Ano lectivo');
    }

    return ano;
  }

  /**
   * Actualiza un ano lectivo
   */
  async actualizarAnioLectivo(
    id: string,
    dto: Partial<CreateAnioLectivoDto>,
  ) {
    const ano = await this.prismaService.anioLectivo.findUnique({
      where: { id },
    });

    if (!ano) {
      throw new NotFoundException('Ano lectivo');
    }

    return await this.prismaService.anioLectivo.update({
      where: { id },
      data: {
        ...(dto.fechaInicio && { fechaInicio: new Date(dto.fechaInicio) }),
        ...(dto.fechaFin && { fechaFin: new Date(dto.fechaFin) }),
        ...(dto.ano && { ano: dto.ano }),
      },
    });
  }
}
