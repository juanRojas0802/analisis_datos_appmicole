import { Test, TestingModule } from '@nestjs/testing';
import { RiesgoController } from './riesgo.controller';
import { RiesgoService } from '../services';

describe('RiesgoController', () => {
  let controller: RiesgoController;

  const mockService = {
    crearComponente: jest.fn(),
    obtenerComponentes: jest.fn(),
    obtenerComponentePorId: jest.fn(),
    crearVariable: jest.fn(),
    obtenerVariables: jest.fn(),
    obtenerVariablesPorComponente: jest.fn(),
    obtenerVariablePorId: jest.fn(),
    registrarValorVariable: jest.fn(),
    obtenerValoresEstudiante: jest.fn(),
    calcularRiesgoEstudiante: jest.fn(),
  };

  const mockComponente = { id: 'comp-1', nombre: 'Académico', variables: [] };
  const mockVariable = { id: 'var-1', nombre: 'Promedio', peso: 1.0 };
  const mockValor = { id: 'val-1', valor: 80 };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RiesgoController],
      providers: [{ provide: RiesgoService, useValue: mockService }],
    }).compile();

    controller = module.get<RiesgoController>(RiesgoController);
  });

  afterEach(() => jest.resetAllMocks());

  it('crea componente de riesgo', async () => {
    const dto: any = { nombre: 'Académico', descripcion: 'Desc' };
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.crearComponente.mockResolvedValueOnce(mockComponente);

    const result = await controller.crearComponente(dto, req);

    expect(result).toEqual(mockComponente);
    expect(mockService.crearComponente).toHaveBeenCalledWith(dto, 'inst-1');
  });

  it('obtiene componentes', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.obtenerComponentes.mockResolvedValueOnce([mockComponente]);

    const result = await controller.obtenerComponentes(req);

    expect(result).toEqual([mockComponente]);
    expect(mockService.obtenerComponentes).toHaveBeenCalledWith('inst-1');
  });

  it('obtiene componente por id', async () => {
    mockService.obtenerComponentePorId.mockResolvedValueOnce(mockComponente);

    const result = await controller.obtenerComponentePorId('comp-1');

    expect(result).toEqual(mockComponente);
    expect(mockService.obtenerComponentePorId).toHaveBeenCalledWith('comp-1');
  });

  it('crea variable de riesgo', async () => {
    const dto: any = { nombre: 'Promedio', peso: 1.0, componenteId: 'comp-1' };
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.crearVariable.mockResolvedValueOnce(mockVariable);

    const result = await controller.crearVariable(dto, req);

    expect(result).toEqual(mockVariable);
    expect(mockService.crearVariable).toHaveBeenCalledWith(dto, 'inst-1');
  });

  it('obtiene variables', async () => {
    const req: any = { user: { institucionId: 'inst-1' } };
    mockService.obtenerVariables.mockResolvedValueOnce([mockVariable]);

    const result = await controller.obtenerVariables(req);

    expect(result).toEqual([mockVariable]);
    expect(mockService.obtenerVariables).toHaveBeenCalledWith('inst-1');
  });

  it('obtiene variables por componente', async () => {
    mockService.obtenerVariablesPorComponente.mockResolvedValueOnce([mockVariable]);

    const result = await controller.obtenerVariablesPorComponente('comp-1');

    expect(result).toEqual([mockVariable]);
    expect(mockService.obtenerVariablesPorComponente).toHaveBeenCalledWith('comp-1');
  });

  it('obtiene variable por id', async () => {
    mockService.obtenerVariablePorId.mockResolvedValueOnce(mockVariable);

    const result = await controller.obtenerVariablePorId('var-1');

    expect(result).toEqual(mockVariable);
    expect(mockService.obtenerVariablePorId).toHaveBeenCalledWith('var-1');
  });

  it('registra valor de variable para un estudiante', async () => {
    const dto: any = { variableId: 'var-1', estudianteId: 'est-1', anioLectivoId: 'anio-1', valor: 80 };
    const req: any = { user: { id: 'user-1' } };
    mockService.registrarValorVariable.mockResolvedValueOnce(mockValor);

    const result = await controller.registrarValorVariable(dto, req);

    expect(result).toEqual(mockValor);
    expect(mockService.registrarValorVariable).toHaveBeenCalledWith(dto, 'user-1');
  });

  it('obtiene valores de un estudiante en un año lectivo', async () => {
    mockService.obtenerValoresEstudiante.mockResolvedValueOnce([mockValor]);

    const result = await controller.obtenerValoresEstudiante('est-1', 'anio-1');

    expect(result).toEqual([mockValor]);
    expect(mockService.obtenerValoresEstudiante).toHaveBeenCalledWith('est-1', 'anio-1');
  });

  it('calcula riesgo de un estudiante', async () => {
    mockService.calcularRiesgoEstudiante.mockResolvedValueOnce({ puntaje: 45, nivelRiesgo: 'MEDIO' });

    const result = await controller.calcularRiesgo('est-1', 'anio-1');

    expect(result.nivelRiesgo).toBe('MEDIO');
    expect(mockService.calcularRiesgoEstudiante).toHaveBeenCalledWith('est-1', 'anio-1');
  });
});
