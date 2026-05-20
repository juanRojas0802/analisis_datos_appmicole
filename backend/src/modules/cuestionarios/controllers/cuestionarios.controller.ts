import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '@modules/auth/guards';
import { Roles } from '@modules/auth/decorators';
import { CuestionariosService } from '../services/cuestionarios.service';
import { CreatePreguntaDto, UpdatePreguntaDto, RegistrarRespuestasDto } from '../dto';

@Controller('cuestionarios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CuestionariosController {
  constructor(private readonly cuestionariosService: CuestionariosService) {}

  // ─── PREGUNTAS ──────────────────────────────────────────────────────

  @Post('preguntas')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async crearPregunta(@Body() dto: CreatePreguntaDto, @Request() req: any) {
    return this.cuestionariosService.crearPregunta(dto, req.user.institucionId);
  }

  @Get('preguntas')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async obtenerPreguntas(@Request() req: any, @Query('componenteId') componenteId?: string) {
    return this.cuestionariosService.obtenerPreguntas(req.user.institucionId, componenteId);
  }

  @Get('preguntas/por-componente')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async obtenerPorComponente(@Request() req: any) {
    return this.cuestionariosService.obtenerPreguntasPorComponente(req.user.institucionId);
  }

  @Put('preguntas/:id')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async actualizarPregunta(
    @Param('id') id: string,
    @Body() dto: UpdatePreguntaDto,
    @Request() req: any,
  ) {
    return this.cuestionariosService.actualizarPregunta(id, dto, req.user.institucionId);
  }

  @Delete('preguntas/:id')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async eliminarPregunta(@Param('id') id: string, @Request() req: any) {
    return this.cuestionariosService.eliminarPregunta(id, req.user.institucionId);
  }

  // ─── RESPUESTAS ─────────────────────────────────────────────────────

  @Post('respuestas')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async registrarRespuestas(@Body() dto: RegistrarRespuestasDto, @Request() req: any) {
    return this.cuestionariosService.registrarRespuestas(dto, req.user.id);
  }

  @Get('respuestas/estudiante/:estudianteId')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async getRespuestasEstudiante(
    @Param('estudianteId') estudianteId: string,
    @Query('anioLectivoId') anioLectivoId: string,
  ) {
    return this.cuestionariosService.obtenerRespuestasEstudiante(estudianteId, anioLectivoId);
  }

  @Get('analisis/curso/:cursoId')
  @Roles('ADMINISTRADOR', 'PSICOORIENTADOR')
  async getAnalisisCurso(
    @Param('cursoId') cursoId: string,
    @Query('anioLectivoId') anioLectivoId: string,
  ) {
    return this.cuestionariosService.obtenerAnalisisCurso(cursoId, anioLectivoId);
  }
}
