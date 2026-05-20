import { Test, TestingModule } from '@nestjs/testing';
import { IntervencionesController } from './intervenciones.controller';
import { IntervencionesService } from '../services';

describe('IntervencionesController', () => {
  let controller: IntervencionesController;

  const mockService = {
    crearIntervencion: jest.fn(),
    obtenerIntervenciones: jest.fn(),
    obtenerIntervencionesEstudiante: jest.fn(),
    obtenerIntervencionesUsuario: jest.fn(),
    obtenerIntervencionPorId: jest.fn(),
    actualizarIntervencion: jest.fn(),
    marcarCompletada: jest.fn(),
    obtenerEstadisticasIntervenciones: jest.fn(),
  };

  const mockIntervencion = { id: 'int-1', descripcion: 'Test', resultado: 'PENDIENTE' };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IntervencionesController],
      providers: [{ provide: IntervencionesService, useValue: mockService }],
    }).compile();

    controller = module.get<IntervencionesController>(IntervencionesController);
  });

  afterEach(() => jest.resetAllMocks());

  it('crea intervención', async () => {
    const dto: any = { descripcion: 'Reunión', tipo: 'FAMILIAR', estudianteId: 'est-1', anioLectivoId: 'anio-1' };
    const req: any = { user: { id: 'user-1' } };
    mockService.crearIntervencion.mockResolvedValueOnce(mockIntervencion);

    const result = await controller.crearIntervencion(dto, req);

    expect(result).toEqual(mockIntervencion);
    expect(mockService.crearIntervencion).toHaveBeenCalledWith(dto, 'user-1');
  });

  it('obtiene intervenciones de la institución', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.obtenerIntervenciones.mockResolvedValueOnce([mockIntervencion]);

    const result = await controller.obtenerIntervenciones(req);

    expect(result).toEqual([mockIntervencion]);
    expect(mockService.obtenerIntervenciones).toHaveBeenCalledWith('inst-1');
  });

  it('obtiene intervenciones de un estudiante', async () => {
    mockService.obtenerIntervencionesEstudiante.mockResolvedValueOnce([mockIntervencion]);

    const result = await controller.obtenerIntervencionesEstudiante('est-1');

    expect(result).toEqual([mockIntervencion]);
    expect(mockService.obtenerIntervencionesEstudiante).toHaveBeenCalledWith('est-1');
  });

  it('obtiene mis intervenciones (usuario actual)', async () => {
    const req: any = { user: { id: 'user-1' } };
    mockService.obtenerIntervencionesUsuario.mockResolvedValueOnce([mockIntervencion]);

    const result = await controller.obtenerMisIntervenciones(req);

    expect(result).toEqual([mockIntervencion]);
    expect(mockService.obtenerIntervencionesUsuario).toHaveBeenCalledWith('user-1');
  });

  it('obtiene intervención por id', async () => {
    mockService.obtenerIntervencionPorId.mockResolvedValueOnce(mockIntervencion);

    const result = await controller.obtenerIntervencionPorId('int-1');

    expect(result).toEqual(mockIntervencion);
    expect(mockService.obtenerIntervencionPorId).toHaveBeenCalledWith('int-1');
  });

  it('actualiza intervención', async () => {
    const dto: any = { descripcion: 'Actualizada' };
    const actualizada = { ...mockIntervencion, descripcion: 'Actualizada' };
    mockService.actualizarIntervencion.mockResolvedValueOnce(actualizada);

    const result = await controller.actualizarIntervencion('int-1', dto);

    expect(result.descripcion).toBe('Actualizada');
    expect(mockService.actualizarIntervencion).toHaveBeenCalledWith('int-1', dto);
  });

  it('marca intervención como completada', async () => {
    const completada = { ...mockIntervencion, resultado: 'COMPLETADA' };
    mockService.marcarCompletada.mockResolvedValueOnce(completada);

    const result = await controller.marcarCompletada('int-1', { observaciones: 'OK' });

    expect(result.resultado).toBe('COMPLETADA');
    expect(mockService.marcarCompletada).toHaveBeenCalledWith('int-1', 'OK');
  });

  it('obtiene estadísticas de intervenciones', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.obtenerEstadisticasIntervenciones.mockResolvedValueOnce({ totalIntervenciones: 5 });

    const result = await controller.obtenerEstadisticas(req);

    expect(result.totalIntervenciones).toBe(5);
    expect(mockService.obtenerEstadisticasIntervenciones).toHaveBeenCalledWith('inst-1');
  });
});
