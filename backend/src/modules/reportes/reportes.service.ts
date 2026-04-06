import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Obtener estadísticas generales del sistema
   */
  async obtenerEstadisticasGenerales(institucionId: string) {
    const [totalEstudiantes, totalAlertasActivas, totalIntervenciones, intervencionesCompletadas] =
      await Promise.all([
        this.prisma.estudiante.count({
          where: {
            institucionId,
          },
        }),
        this.prisma.alerta.count({
          where: {
            estudiante: {
              institucionId,
            },
          },
        }),
        this.prisma.intervencion.count({
          where: {
            estudiante: {
              institucionId,
            },
          },
        }),
        this.prisma.intervencion.count({
          where: {
            estudiante: { institucionId },
            resultado: 'COMPLETADA',
          },
        }),
      ]);

    return {
      totalEstudiantes,
      totalAlertasActivas,
      totalIntervenciones,
      intervencionesCompletadas,
      timestamp: new Date(),
    };
  }

  /**
   * Obtener distribución de estudiantes por grado
   */
  async obtenerDistribucionPorGrado(institucionId: string) {
    const gradosConfig = [
      { numero: 6, nombre: 'Sexto' },
      { numero: 7, nombre: 'Séptimo' },
      { numero: 8, nombre: 'Octavo' },
      { numero: 9, nombre: 'Noveno' },
      { numero: 10, nombre: 'Décimo' },
      { numero: 11, nombre: 'Undécimo' },
    ];

    const resultado = await Promise.all(
      gradosConfig.map(async ({ numero, nombre }) => {
        const totalEstudiantes = await this.prisma.estudiante.count({
          where: {
            institucionId,
            curso: { grado: { numero } },
          },
        });
        return { grado: nombre, numero, totalEstudiantes };
      }),
    );

    return resultado;
  }

  /**
   * Obtener distribución de alertas por nivel de riesgo
   */
  async obtenerDistribucionAlertas(institucionId: string) {
    const alertas = await this.prisma.alerta.findMany({
      where: {
        estudiante: {
          institucionId,
        },
      },
      select: {
        nivelRiesgo: { select: { nombre: true } },
      },
    });

    const mapa = {
      BAJO: 0,
      MEDIO: 0,
      ALTO: 0,
      CRITICO: 0,
    };

    alertas.forEach((alerta) => {
      const nivel = alerta.nivelRiesgo?.nombre;
      if (nivel && mapa.hasOwnProperty(nivel)) {
        mapa[nivel]++;
      }
    });

    return {
      BAJO: mapa.BAJO,
      MEDIO: mapa.MEDIO,
      ALTO: mapa.ALTO,
      CRITICO: mapa.CRITICO,
    };
  }

  /**
   * Obtener estudiantes en riesgo crítico
   */
  async obtenerEstudiantesRiesgoCritico(
    institucionId: string,
    limit: number = 10,
  ) {
    const estudiantesConAlertas = await this.prisma.estudiante.findMany({
      where: {
        institucionId,
      },
      include: {
        alertas: {
          include: { nivelRiesgo: true },
        },
        curso: {
          include: {
            grado: true,
          },
        },
      },
      take: limit,
    });

    // Filtrar solo estudiantes con alertas ALTO o CRITICO
    return estudiantesConAlertas
      .map((e) => ({
        ...e,
        alertasAltas: e.alertas.filter(
          (a) => a.nivelRiesgo?.nombre === 'ALTO' || a.nivelRiesgo?.nombre === 'CRITICO',
        ),
      }))
      .filter((e) => e.alertasAltas.length > 0)
      .sort((a, b) => b.alertasAltas.length - a.alertasAltas.length)
      .slice(0, limit);
  }

  /**
   * Obtener resumen de intervenciones por tipo
   */
  async obtenerIntervencionesPorTipo(institucionId: string) {
    const intervenciones = await this.prisma.intervencion.groupBy({
      by: ['tipo'],
      where: {
        estudiante: {
          institucionId,
        },
      },
      _count: true,
    });

    const tipos = [
      'ACADEMICA',
      'FAMILIAR',
      'PSICOLOGICA',
      'ECONOMICA',
      'SOCIAL',
      'CONVIVENCIA',
    ];
    const resultado = {};

    tipos.forEach((tipo) => {
      resultado[tipo] = 0;
    });

    intervenciones.forEach((inter) => {
      if (resultado.hasOwnProperty(inter.tipo)) {
        resultado[inter.tipo] = inter._count;
      }
    });

    return resultado;
  }

  /**
   * Obtener reporte de componentes de riesgo más activos
   */
  async obtenerComponentesRiesgoActivos(institucionId: string) {
    const componentes = await this.prisma.componenteRiesgo.findMany({
      where: { institucionId },
    });

    return componentes.map((comp) => ({
      id: comp.id,
      nombre: comp.nombre,
      descripcion: comp.descripcion,
    }));
  }

  /**
   * Obtener evolución de alertas en últimos 7 días
   */
  async obtenerEvolucionAlertas(institucionId: string) {
    const hace7Dias = new Date();
    hace7Dias.setDate(hace7Dias.getDate() - 7);

    const alertas = await this.prisma.alerta.findMany({
      where: {
        estudiante: {
          institucionId,
        },
        fechaCreacion: { gte: hace7Dias },
      },
      select: {
        fechaCreacion: true,
        nivelRiesgo: true,
      },
    });

    // Agrupar por fecha
    const porFecha = {};
    for (let i = 6; i >= 0; i--) {
      const fecha = new Date();
      fecha.setDate(fecha.getDate() - i);
      const fechaStr = fecha.toISOString().split('T')[0];
      porFecha[fechaStr] = 0;
    }

    alertas.forEach((alerta) => {
      const fechaStr = alerta.fechaCreacion.toISOString().split('T')[0];
      if (porFecha.hasOwnProperty(fechaStr)) {
        porFecha[fechaStr]++;
      }
    });

    return Object.entries(porFecha).map(([fecha, count]) => ({
      fecha,
      total: count,
    }));
  }

  /**
   * Obtener dashboard completo
   */
  async obtenerDashboardCompleto(institucionId: string) {
    const [
      estadisticas,
      distribucionGrados,
      alertasPorRiesgo,
      estudiantesRiesgoCritico,
      intervencionesPorTipo,
      componentesActivos,
      evolucionAlertas,
    ] = await Promise.all([
      this.obtenerEstadisticasGenerales(institucionId),
      this.obtenerDistribucionPorGrado(institucionId),
      this.obtenerDistribucionAlertas(institucionId),
      this.obtenerEstudiantesRiesgoCritico(institucionId, 5),
      this.obtenerIntervencionesPorTipo(institucionId),
      this.obtenerComponentesRiesgoActivos(institucionId),
      this.obtenerEvolucionAlertas(institucionId),
    ]);

    return {
      estadisticas,
      graficos: {
        distribucionGrados,
        alertasPorRiesgo,
        intervencionesPorTipo,
        evolucionAlertas,
      },
      datos: {
        estudiantesRiesgoCritico,
        componentesActivos,
      },
      timestamp: new Date(),
    };
  }
}
