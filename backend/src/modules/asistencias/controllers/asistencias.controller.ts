import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { AsistenciasService } from '../services/asistencias.service';
import { RegistroAsistenciaDto } from '../dto/registro-asistencia.dto';

@Controller('asistencias')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AsistenciasController {
  constructor(private readonly asistenciasService: AsistenciasService) {}

  /** Registrar asistencia de un curso completo en una fecha y periodo */
  @Post('registro')
  async registrarAsistencia(@Body() dto: RegistroAsistenciaDto, @Request() req: any) {
    return this.asistenciasService.registrarAsistenciaCurso(dto, req.user.id);
  }

  /** Obtener asistencia de un curso en una fecha específica, o historial si no hay fecha */
  @Get('curso/:cursoId')
  async obtenerAsistenciaCurso(
    @Param('cursoId') cursoId: string,
    @Query('fecha') fecha?: string,
    @Query('anioLectivoId') anioLectivoId?: string,
  ) {
    if (fecha) {
      return this.asistenciasService.obtenerAsistenciaCurso(cursoId, fecha);
    }
    return this.asistenciasService.obtenerHistorialCurso(cursoId, anioLectivoId);
  }

  /** Obtener historial completo de asistencia de un estudiante */
  @Get('estudiante/:estudianteId')
  async obtenerHistorialEstudiante(@Param('estudianteId') estudianteId: string) {
    return this.asistenciasService.obtenerHistorialEstudiante(estudianteId);
  }

  /** Resumen estadístico de asistencia de un curso */
  @Get('resumen/:cursoId')
  async obtenerResumenCurso(
    @Param('cursoId') cursoId: string,
    @Query('anioLectivoId') anioLectivoId?: string,
  ) {
    return this.asistenciasService.obtenerResumenCurso(cursoId, anioLectivoId);
  }

  /** Listar fechas/periodos con registros de un curso */
  @Get('fechas/:cursoId')
  async obtenerFechas(
    @Param('cursoId') cursoId: string,
    @Query('anioLectivoId') anioLectivoId: string,
  ) {
    return this.asistenciasService.obtenerRegistrosPorFecha(cursoId, anioLectivoId);
  }
}
