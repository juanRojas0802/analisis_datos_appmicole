import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import { JwtAuthGuard } from '../auth/guards';

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    institucionId: string;
    rol: string;
  };
}

@Controller('reportes')
@UseGuards(JwtAuthGuard)
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  /**
   * GET /api/v1/reportes/estadisticas
   * Obtener estadísticas generales
   */
  @Get('estadisticas')
  async obtenerEstadisticas(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerEstadisticasGenerales(
      institucionId,
    );
  }

  /**
   * GET /api/v1/reportes/distribucion-grados
   * Obtener distribución de estudiantes por grado
   */
  @Get('distribucion-grados')
  async obtenerDistribucionGrados(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerDistribucionPorGrado(
      institucionId,
    );
  }

  /**
   * GET /api/v1/reportes/alertas
   * Obtener distribución de alertas por nivel de riesgo
   */
  @Get('alertas')
  async obtenerDistribucionAlertas(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerDistribucionAlertas(
      institucionId,
    );
  }

  /**
   * GET /api/v1/reportes/riesgo-critico
   * Obtener estudiantes en riesgo crítico
   */
  @Get('riesgo-critico')
  async obtenerRiesgoCritico(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerEstudiantesRiesgoCritico(
      institucionId,
    );
  }

  /**
   * GET /api/v1/reportes/intervenciones
   * Obtener intervenciones por tipo
   */
  @Get('intervenciones')
  async obtenerIntervenciones(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerIntervencionesPorTipo(
      institucionId,
    );
  }

  /**
   * GET /api/v1/reportes/componentes-riesgo
   * Obtener componentes de riesgo activos
   */
  @Get('componentes-riesgo')
  async obtenerComponentesRiesgo(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerComponentesRiesgoActivos(
      institucionId,
    );
  }

  /**
   * GET /api/v1/reportes/evolucion-alertas
   * Obtener evolución de alertas últimos 7 días
   */
  @Get('evolucion-alertas')
  async obtenerEvolucionAlertas(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerEvolucionAlertas(institucionId);
  }

  /**
   * GET /api/v1/reportes/dashboard
   * Obtener dashboard completo con todos los gráficos
   */
  @Get('dashboard')
  async obtenerDashboardCompleto(@Req() req: AuthenticatedRequest) {
    const institucionId = req.user?.['institucionId'];
    return await this.reportesService.obtenerDashboardCompleto(institucionId);
  }
}
