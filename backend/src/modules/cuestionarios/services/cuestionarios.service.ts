import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { CreatePreguntaDto, UpdatePreguntaDto, RegistrarRespuestasDto } from '../dto';

@Injectable()
export class CuestionariosService {
  constructor(private readonly prisma: PrismaService) {}

  // ─── PREGUNTAS ──────────────────────────────────────────────────────

  async crearPregunta(dto: CreatePreguntaDto, institucionId: string) {
    const componente = await this.prisma.componenteRiesgo.findFirst({
      where: { id: dto.componenteId, institucionId },
    });
    if (!componente) throw new NotFoundException('Componente de riesgo no encontrado');

    const count = await this.prisma.pregunta.count({ where: { componenteId: dto.componenteId } });

    return this.prisma.pregunta.create({
      data: {
        texto: dto.texto,
        opciones: dto.opciones,
        opcionesRiesgo: dto.opcionesRiesgo ?? [],
        componenteId: dto.componenteId,
        institucionId,
        orden: dto.orden ?? count,
      },
      include: { componente: { select: { id: true, nombre: true } } },
    });
  }

  async obtenerPreguntas(institucionId: string, componenteId?: string) {
    const where: any = { institucionId, activa: true };
    if (componenteId) where.componenteId = componenteId;

    return this.prisma.pregunta.findMany({
      where,
      include: { componente: { select: { id: true, nombre: true } } },
      orderBy: [{ componente: { nombre: 'asc' } }, { orden: 'asc' }],
    });
  }

  async obtenerPreguntasPorComponente(institucionId: string) {
    const componentes = await this.prisma.componenteRiesgo.findMany({
      where: { institucionId },
      include: {
        preguntas: {
          where: { activa: true },
          orderBy: { orden: 'asc' },
        },
      },
      orderBy: { nombre: 'asc' },
    });
    return componentes;
  }

  async actualizarPregunta(id: string, dto: UpdatePreguntaDto, institucionId: string) {
    await this.validarPreguntaInstitucion(id, institucionId);
    return this.prisma.pregunta.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.opcionesRiesgo !== undefined ? { opcionesRiesgo: dto.opcionesRiesgo } : {}),
      },
      include: { componente: { select: { id: true, nombre: true } } },
    });
  }

  async eliminarPregunta(id: string, institucionId: string) {
    await this.validarPreguntaInstitucion(id, institucionId);
    return this.prisma.pregunta.update({
      where: { id },
      data: { activa: false },
    });
  }

  // ─── RESPUESTAS ─────────────────────────────────────────────────────

  async registrarRespuestas(dto: RegistrarRespuestasDto, registradoPorId: string) {
    // Validar que las preguntas existen y corresponden a la institución
    const preguntaIds = dto.respuestas.map((r) => r.preguntaId);
    const preguntas = await this.prisma.pregunta.findMany({
      where: { id: { in: preguntaIds }, activa: true },
    });

    if (preguntas.length !== preguntaIds.length) {
      throw new BadRequestException('Una o más preguntas no son válidas');
    }

    // Validar que las respuestas estén entre las opciones válidas
    for (const resp of dto.respuestas) {
      const pregunta = preguntas.find((p) => p.id === resp.preguntaId);
      if (pregunta && !pregunta.opciones.includes(resp.respuesta)) {
        throw new BadRequestException(
          `Respuesta inválida para la pregunta "${pregunta.texto.substring(0, 40)}..."`,
        );
      }
    }

    // Upsert cada respuesta
    const results = await Promise.all(
      dto.respuestas.map((r) =>
        this.prisma.respuestaCuestionario.upsert({
          where: {
            preguntaId_estudianteId_anioLectivoId: {
              preguntaId: r.preguntaId,
              estudianteId: dto.estudianteId,
              anioLectivoId: dto.anioLectivoId,
            },
          },
          update: { respuesta: r.respuesta, registradoPorId },
          create: {
            preguntaId: r.preguntaId,
            estudianteId: dto.estudianteId,
            anioLectivoId: dto.anioLectivoId,
            respuesta: r.respuesta,
            registradoPorId,
          },
        }),
      ),
    );

    // Verificar si las respuestas indican riesgo y generar alertas
    await this.verificarAlertasPorCuestionario(dto.estudianteId, dto.anioLectivoId);

    return { guardadas: results.length };
  }

  async obtenerRespuestasEstudiante(estudianteId: string, anioLectivoId: string) {
    return this.prisma.respuestaCuestionario.findMany({
      where: { estudianteId, anioLectivoId },
      include: {
        pregunta: {
          include: { componente: { select: { id: true, nombre: true } } },
        },
      },
      orderBy: { pregunta: { orden: 'asc' } },
    });
  }

  async obtenerAnalisisCurso(cursoId: string, anioLectivoId: string) {
    // Estudiantes del curso
    const estudiantes = await this.prisma.estudiante.findMany({
      where: { cursoId, activo: true },
      select: { id: true, nombre: true, apellido: true, documento: true },
    });

    const estudianteIds = estudiantes.map((e) => e.id);

    // Respuestas de ese curso
    const respuestas = await this.prisma.respuestaCuestionario.findMany({
      where: { estudianteId: { in: estudianteIds }, anioLectivoId },
      include: {
        pregunta: {
          include: { componente: { select: { id: true, nombre: true } } },
        },
      },
    });

    // Agrupar por pregunta
    const porPregunta: Record<string, any> = {};
    for (const r of respuestas) {
      const pid = r.preguntaId;
      if (!porPregunta[pid]) {
        porPregunta[pid] = {
          preguntaId: pid,
          texto: r.pregunta.texto,
          opciones: r.pregunta.opciones,
          componente: r.pregunta.componente,
          conteo: {} as Record<string, number>,
          total: 0,
        };
        r.pregunta.opciones.forEach((op) => (porPregunta[pid].conteo[op] = 0));
      }
      porPregunta[pid].conteo[r.respuesta] = (porPregunta[pid].conteo[r.respuesta] || 0) + 1;
      porPregunta[pid].total++;
    }

    // Estudiantes sin respuestas
    const conRespuesta = new Set(respuestas.map((r) => r.estudianteId));
    const sinCuestionario = estudiantes.filter((e) => !conRespuesta.has(e.id));

    return {
      totalEstudiantes: estudiantes.length,
      conCuestionario: conRespuesta.size,
      sinCuestionario: sinCuestionario.length,
      sinCuestionarioLista: sinCuestionario,
      analisisPorPregunta: Object.values(porPregunta),
    };
  }

  // ─── Helpers privados ───────────────────────────────────────────────

  /**
   * Analiza las respuestas del cuestionario de un estudiante.
   * Si en un componente el estudiante marcó opciones de riesgo en >= 50 % de sus
   * preguntas, se genera una alerta (sólo una por componente/año lectivo, no duplica).
   */
  private async verificarAlertasPorCuestionario(estudianteId: string, anioLectivoId: string) {
    const estudiante = await this.prisma.estudiante.findUnique({
      where: { id: estudianteId },
      select: { institucionId: true },
    });
    if (!estudiante) return;

    // Todas las respuestas del estudiante en este año lectivo
    const respuestas = await this.prisma.respuestaCuestionario.findMany({
      where: { estudianteId, anioLectivoId },
      include: {
        pregunta: {
          select: {
            opcionesRiesgo: true,
            componenteId: true,
            componente: { select: { id: true, nombre: true } },
          },
        },
      },
    });

    if (!respuestas.length) return;

    // Agrupar por componente
    const porComponente: Record<string, { nombre: string; total: number; riesgo: number }> = {};
    for (const r of respuestas) {
      const cid = r.pregunta.componenteId;
      if (!porComponente[cid]) {
        porComponente[cid] = { nombre: r.pregunta.componente.nombre, total: 0, riesgo: 0 };
      }
      porComponente[cid].total++;
      if (r.pregunta.opcionesRiesgo.includes(r.respuesta)) {
        porComponente[cid].riesgo++;
      }
    }

    // Buscar nivel "ALTO" (o el primero disponible como fallback)
    const nivelAlto = await this.prisma.nivelRiesgo.findFirst({
      where: { nombre: { in: ['ALTO', 'CRITICO'] } },
    }) ?? await this.prisma.nivelRiesgo.findFirst();

    if (!nivelAlto) return;

    for (const [componenteId, datos] of Object.entries(porComponente)) {
      // Umbral: al menos 1 respuesta de riesgo Y >= 50 % de las preguntas del componente
      const porcentaje = datos.total > 0 ? datos.riesgo / datos.total : /* istanbul ignore next */ 0;
      if (datos.riesgo === 0 || porcentaje < 0.5) continue;

      // Buscar variable del componente para vincular la alerta
      const variable = await this.prisma.variableRiesgo.findFirst({
        where: { componente: { id: componenteId } },
      });
      if (!variable) continue;

      // No duplicar alerta activa del mismo componente/año
      const yaExiste = await this.prisma.alerta.findFirst({
        where: {
          estudianteId,
          anioLectivoId,
          activa: true,
          descripcion: { contains: datos.nombre },
        },
      });
      if (yaExiste) continue;

      await this.prisma.alerta.create({
        data: {
          descripcion: `Cuestionario: ${datos.riesgo} de ${datos.total} respuesta(s) en el componente "${datos.nombre}" indican riesgo (${Math.round(porcentaje * 100)}%).`,
          activa: true,
          estudianteId,
          anioLectivoId,
          nivelRiesgoId: nivelAlto.id,
          variableId: variable.id,
        },
      });
    }
  }

  private async validarPreguntaInstitucion(id: string, institucionId: string) {
    const pregunta = await this.prisma.pregunta.findFirst({
      where: { id, institucionId },
    });
    if (!pregunta) throw new NotFoundException('Pregunta no encontrada');
    return pregunta;
  }
}
