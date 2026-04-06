import { Test, TestingModule } from '@nestjs/testing';
import { AlertasController } from './alertas.controller';
import { AlertasService } from '../services/alertas.service';

describe('AlertasController', () => {
  let controller: AlertasController;
  let service: AlertasService;

  const mockService = {
    crearAlerta: jest.fn(),
    obtenerAlertasActivas: jest.fn(),
    obtenerAlertasEstudiante: jest.fn(),
    obtenerAlertaPorId: jest.fn(),
    cerrarAlerta: jest.fn(),
    obtenerEstadisticasAlertas: jest.fn(),
  };

  const mockAlerta = { id: 'alert-1', descripcion: 'Alerta X', activa: true };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlertasController],
      providers: [{ provide: AlertasService, useValue: mockService }],
    }).compile();

    controller = module.get<AlertasController>(AlertasController);
    service = module.get<AlertasService>(AlertasService);
  });

  afterEach(() => jest.clearAllMocks());

  it('crea alerta y retorna resultado', async () => {
    const dto = { descripcion: 'Alerta', estudianteId: 'est-1', variableId: 'var-1', nivelRiesgoId: 'niv-1', anioLectivoId: 'anio-1' };
    mockService.crearAlerta.mockResolvedValueOnce(mockAlerta);

    const res = await controller.crearAlerta(dto);
    expect(res).toEqual(mockAlerta);
    expect(mockService.crearAlerta).toHaveBeenCalledWith(dto);
  });

  it('obtiene alertas activas', async () => {
    mockService.obtenerAlertasActivas.mockResolvedValueOnce([mockAlerta]);
    const req: any = { user: { institucionId: 'inst-1' } };

    const res = await controller.obtenerAlertasActivas(req);
    expect(res).toEqual([mockAlerta]);
    expect(mockService.obtenerAlertasActivas).toHaveBeenCalledWith('inst-1');
  });

  it('obtiene alertas de estudiante', async () => {
    mockService.obtenerAlertasEstudiante.mockResolvedValueOnce([mockAlerta]);
    const res = await controller.obtenerAlertasEstudiante('est-1');
    expect(res).toEqual([mockAlerta]);
    expect(mockService.obtenerAlertasEstudiante).toHaveBeenCalledWith('est-1');
  });

  it('obtiene alerta por id', async () => {
    mockService.obtenerAlertaPorId.mockResolvedValueOnce(mockAlerta);
    const res = await controller.obtenerAlertaPorId('alert-1');
    expect(res).toEqual(mockAlerta);
    expect(mockService.obtenerAlertaPorId).toHaveBeenCalledWith('alert-1');
  });

  it('cierra alerta', async () => {
    mockService.cerrarAlerta.mockResolvedValueOnce({ ...mockAlerta, activa: false });
    const res = await controller.cerrarAlerta('alert-1');
    expect(res.activa).toBe(false);
    expect(mockService.cerrarAlerta).toHaveBeenCalledWith('alert-1');
  });

  it('obtiene estadisticas', async () => {
    mockService.obtenerEstadisticasAlertas.mockResolvedValueOnce({ totalAlertasActivas: 5, alertasPorNivel: [] });
    const req: any = { user: { institucionId: 'inst-1' } };
    const res = await controller.obtenerEstadisticas(req);
    expect(res.totalAlertasActivas).toBe(5);
    expect(mockService.obtenerEstadisticasAlertas).toHaveBeenCalledWith('inst-1');
  });
});
