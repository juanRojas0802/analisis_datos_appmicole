import { Test, TestingModule } from '@nestjs/testing';
import { AsistenciasController } from './asistencias.controller';
import { AsistenciasService } from '../services/asistencias.service';

describe('AsistenciasController', () => {
  let controller: AsistenciasController;

  const mockService = {
    registrarAsistenciaCurso: jest.fn(),
    obtenerAsistenciaCurso: jest.fn(),
    obtenerHistorialCurso: jest.fn(),
    obtenerHistorialEstudiante: jest.fn(),
    obtenerResumenCurso: jest.fn(),
    obtenerRegistrosPorFecha: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AsistenciasController],
      providers: [{ provide: AsistenciasService, useValue: mockService }],
    }).compile();

    controller = module.get<AsistenciasController>(AsistenciasController);
  });

  afterEach(() => jest.resetAllMocks());

  it('registra asistencia del curso', async () => {
    const dto: any = { cursoId: 'curso-1', fecha: '2025-03-10', anioLectivoId: 'anio-1', registros: [] };
    const req: any = { user: { id: 'user-1' } };
    mockService.registrarAsistenciaCurso.mockResolvedValueOnce({ total: 0, presentes: 0, ausentes: 0 });

    const result = await controller.registrarAsistencia(dto, req);

    expect(result).toEqual({ total: 0, presentes: 0, ausentes: 0 });
    expect(mockService.registrarAsistenciaCurso).toHaveBeenCalledWith(dto, 'user-1');
  });

  it('[RAMA] obtenerAsistenciaCurso con fecha → delega a obtenerAsistenciaCurso', async () => {
    mockService.obtenerAsistenciaCurso.mockResolvedValueOnce([]);

    await controller.obtenerAsistenciaCurso('curso-1', '2025-03-10');

    expect(mockService.obtenerAsistenciaCurso).toHaveBeenCalledWith('curso-1', '2025-03-10');
    expect(mockService.obtenerHistorialCurso).not.toHaveBeenCalled();
  });

  it('[RAMA] obtenerAsistenciaCurso sin fecha → delega a obtenerHistorialCurso', async () => {
    mockService.obtenerHistorialCurso.mockResolvedValueOnce([]);

    await controller.obtenerAsistenciaCurso('curso-1', undefined, 'anio-1');

    expect(mockService.obtenerHistorialCurso).toHaveBeenCalledWith('curso-1', 'anio-1');
    expect(mockService.obtenerAsistenciaCurso).not.toHaveBeenCalled();
  });

  it('obtiene historial de un estudiante', async () => {
    mockService.obtenerHistorialEstudiante.mockResolvedValueOnce([]);

    await controller.obtenerHistorialEstudiante('est-1');

    expect(mockService.obtenerHistorialEstudiante).toHaveBeenCalledWith('est-1');
  });

  it('obtiene resumen del curso', async () => {
    mockService.obtenerResumenCurso.mockResolvedValueOnce({ total: 10 });

    const result = await controller.obtenerResumenCurso('curso-1', 'anio-1');

    expect(result.total).toBe(10);
    expect(mockService.obtenerResumenCurso).toHaveBeenCalledWith('curso-1', 'anio-1');
  });

  it('obtiene fechas con registros del curso', async () => {
    mockService.obtenerRegistrosPorFecha.mockResolvedValueOnce([]);

    await controller.obtenerFechas('curso-1', 'anio-1');

    expect(mockService.obtenerRegistrosPorFecha).toHaveBeenCalledWith('curso-1', 'anio-1');
  });
});
