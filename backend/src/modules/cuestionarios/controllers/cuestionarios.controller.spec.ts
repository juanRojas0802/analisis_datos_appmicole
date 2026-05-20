import { Test, TestingModule } from '@nestjs/testing';
import { CuestionariosController } from './cuestionarios.controller';
import { CuestionariosService } from '../services/cuestionarios.service';

describe('CuestionariosController', () => {
  let controller: CuestionariosController;

  const mockService = {
    crearPregunta: jest.fn(),
    obtenerPreguntas: jest.fn(),
    obtenerPreguntasPorComponente: jest.fn(),
    actualizarPregunta: jest.fn(),
    eliminarPregunta: jest.fn(),
    registrarRespuestas: jest.fn(),
    obtenerRespuestasEstudiante: jest.fn(),
    obtenerAnalisisCurso: jest.fn(),
  };

  const mockPregunta = { id: 'preg-1', texto: '¿Reprobó?', opciones: ['Sí', 'No'] };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuestionariosController],
      providers: [{ provide: CuestionariosService, useValue: mockService }],
    }).compile();

    controller = module.get<CuestionariosController>(CuestionariosController);
  });

  afterEach(() => jest.resetAllMocks());

  it('crea una pregunta', async () => {
    const dto: any = { texto: '¿Reprobó?', opciones: ['Sí', 'No'], componenteId: 'comp-1' };
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.crearPregunta.mockResolvedValueOnce(mockPregunta);

    const result = await controller.crearPregunta(dto, req);

    expect(result).toEqual(mockPregunta);
    expect(mockService.crearPregunta).toHaveBeenCalledWith(dto, 'inst-1');
  });

  it('obtiene preguntas con filtro opcional de componente', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.obtenerPreguntas.mockResolvedValueOnce([mockPregunta]);

    const result = await controller.obtenerPreguntas(req, 'comp-1');

    expect(result).toEqual([mockPregunta]);
    expect(mockService.obtenerPreguntas).toHaveBeenCalledWith('inst-1', 'comp-1');
  });

  it('obtiene preguntas agrupadas por componente', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.obtenerPreguntasPorComponente.mockResolvedValueOnce([]);

    await controller.obtenerPorComponente(req);

    expect(mockService.obtenerPreguntasPorComponente).toHaveBeenCalledWith('inst-1');
  });

  it('actualiza una pregunta', async () => {
    const dto: any = { texto: 'Nuevo texto' };
    const req: any = { user: { institucionId: 'inst-1' } };
    const actualizada = { ...mockPregunta, texto: 'Nuevo texto' };
    mockService.actualizarPregunta.mockResolvedValueOnce(actualizada);

    const result = await controller.actualizarPregunta('preg-1', dto, req);

    expect(result.texto).toBe('Nuevo texto');
    expect(mockService.actualizarPregunta).toHaveBeenCalledWith('preg-1', dto, 'inst-1');
  });

  it('elimina una pregunta', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.eliminarPregunta.mockResolvedValueOnce({ ...mockPregunta, activa: false });

    await controller.eliminarPregunta('preg-1', req);

    expect(mockService.eliminarPregunta).toHaveBeenCalledWith('preg-1', 'inst-1');
  });

  it('registra respuestas', async () => {
    const dto: any = { estudianteId: 'est-1', anioLectivoId: 'anio-1', respuestas: [] };
    const req: any = { user: { id: 'user-1' } };
    mockService.registrarRespuestas.mockResolvedValueOnce({ guardadas: 0 });

    const result = await controller.registrarRespuestas(dto, req);

    expect(result).toEqual({ guardadas: 0 });
    expect(mockService.registrarRespuestas).toHaveBeenCalledWith(dto, 'user-1');
  });

  it('obtiene respuestas de un estudiante', async () => {
    mockService.obtenerRespuestasEstudiante.mockResolvedValueOnce([]);

    await controller.getRespuestasEstudiante('est-1', 'anio-1');

    expect(mockService.obtenerRespuestasEstudiante).toHaveBeenCalledWith('est-1', 'anio-1');
  });

  it('obtiene análisis de un curso', async () => {
    mockService.obtenerAnalisisCurso.mockResolvedValueOnce({ totalEstudiantes: 10 });

    const result = await controller.getAnalisisCurso('curso-1', 'anio-1');

    expect(result.totalEstudiantes).toBe(10);
    expect(mockService.obtenerAnalisisCurso).toHaveBeenCalledWith('curso-1', 'anio-1');
  });
});
