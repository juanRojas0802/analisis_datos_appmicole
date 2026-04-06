import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { RegistroAsistenciaDto } from '../dto/registro-asistencia.dto';

// Umbral de ausencias para generar alerta automÃ¡tica
const UMBRAL_AUSENCIAS = 3;

@Injectable()
export class AsistenciasService {
  constructor(private readonly prisma: PrismaService) {}

  async registrarAsistenciaCurso(dto: RegistroAsistenciaDto, registradoPorId: string) {
    const fechaDate = new Date(dto.fecha);

    const results = await Promise.all(
      dto.registros.map((r) =>
        this.prisma.asistencia.upsert({
          where: {
            estudianteId_fecha: {
              estudianteId: r.estudianteId,
              fecha: fechaDate,
            },
          },
          update: {
            presente: r.presente,
            observaciones: r.observaciones,
            registradoPorId,
          },
          create: {
            estudianteId: r.estudianteId,
            cursoId: dto.cursoId,
            fecha: fechaDate,
            presente: r.presente,
            observaciones: r.observaciones,
            registradoPorId,
            anioLectivoId: dto.anioLectivoId,
          },
        }),
      ),
    );

    // Verificar y generar alertas para quienes tienen muchas ausencias
    for (const r of dto.registros) {
      if (!r.presente) {
        await this.verificarYGenerarAlerta(r.estudianteId, dto.anioLectivoId);
      }
    }

    return {
      total: results.length,
      presentes: results.filter((a) => a.presente).length,
      ausentes: results.filter((a) => !a.presente).length,
    };
  }

  async obtenerAsistenciaCurso(cursoId: string, fecha: string) {
    const fechaDate = new Date(fecha);
    return this.prisma.asistencia.findMany({
      where: { cursoId, fecha: fechaDate },
      include: {
        estudiante: { select: { id: true, nombre: true, apellido: true, documento: true } },
        registradoPor: { select: { id: true, nombre: true, apellido: true } },
      },
      orderBy: { estudiante: { apellido: 'asc' } },
    });
  }

  async obtenerHistorialEstudiante(estudianteId: string) {
    return this.prisma.asistencia.findMany({
      where: { estudianteId },
      include: {
        curso: { select: { id: true, nombre: true } },
        anioLectivo: { select: { id: true, ano: true } },
        registradoPor: { select: { id: true, nombre: true, apellido: true } },
      },
      orderBy: { fecha: 'desc' },
    });
  }

  async obtenerHistorialCurso(cursoId: string, anioLectivoId?: string) {
    const where: any = { cursoId };
    if (anioLectivoId) where.anioLectivoId = anioLectivoId;
    return this.prisma.asistencia.findMany({
      where,
      include: {
        estudiante: { select: { id: true, nombre: true, apellido: true, documento: true } },
        curso: { select: { id: true, nombre: true } },
        anioLectivo: { select: { id: true, ano: true } },
        registradoPor: { select: { id: true, nombre: true, apellido: true } },
      },
      orderBy: [{ fecha: 'desc' }, { estudiante: { apellido: 'asc' } }],
    });
  }

  async obtenerResumenCurso(cursoId: string, anioLectivoId?: string) {
    const where: any = { cursoId };
    if (anioLectivoId) where.anioLectivoId = anioLectivoId;

    const [total, presentes] = await Promise.all([
      this.prisma.asistencia.count({ where }),
      this.prisma.asistencia.count({ where: { ...where, presente: true } }),
    ]);

    const ausentes = total - presentes;
    const porcentaje = total > 0 ? Math.round((presentes / total) * 100) : 0;

    const topAusentes = await this.prisma.asistencia.groupBy({
      by: ['estudianteId'],
      where: { cursoId, presente: false, ...(anioLectivoId ? { anioLectivoId } : {}) },
      _count: { presente: true },
      orderBy: { _count: { presente: 'desc' } },
      take: 5,
    });

    const topAusentesConNombre = await Promise.all(
      topAusentes.map(async (a) => {
        const est = await this.prisma.estudiante.findUnique({
          where: { id: a.estudianteId },
          select: { nombre: true, apellido: true, documento: true },
        });
        return { ...est, ausencias: a._count.presente };
      }),
    );

    return { total, presentes, ausentes, porcentaje, topAusentes: topAusentesConNombre };
  }

  async obtenerRegistrosPorFecha(cursoId: string, anioLectivoId: string) {
    return this.prisma.asistencia.findMany({
      where: { cursoId, anioLectivoId },
      select: { fecha: true },
      distinct: ['fecha'],
      orderBy: { fecha: 'desc' },
    });
  }

  private async verificarYGenerarAlerta(estudianteId: string, anioLectivoId: string) {
    const ausencias = await this.prisma.asistencia.count({
      where: { estudianteId, anioLectivoId, presente: false },
    });

    if (ausencias < UMBRAL_AUSENCIAS) return;

    const alertaExistente = await this.prisma.alerta.findFirst({
      where: { estudianteId, anioLectivoId, descripcion: { contains: 'asistencia' }, activa: true },
    });

    if (alertaExistente) return;

    const estudiante = await this.prisma.estudiante.findUnique({
      where: { id: estudianteId },
      select: { institucionId: true },
    });

    if (!estudiante) return;

    const [nivelRiesgo, primeraVariable] = await Promise.all([
      this.prisma.nivelRiesgo.findFirst({ where: { nombre: 'MEDIO' as any } }),
      this.prisma.variableRiesgo.findFirst({ where: { institucionId: estudiante.institucionId } }),
    ]);

    if (!nivelRiesgo || !primeraVariable) return;

    await this.prisma.alerta.create({
      data: {
        descripcion: `Inasistencia reiterada: el estudiante acumula ${ausencias} ausencia(s) en el aÃ±o lectivo actual.`,
        activa: true,
        estudianteId,
        anioLectivoId,
        nivelRiesgoId: nivelRiesgo.id,
        variableId: primeraVariable.id,
      },
    });
  }
}
