import { Test, TestingModule } from '@nestjs/testing';
import { ReportesController } from './reportes.controller';
import { ReportesService } from './reportes.service';

describe('ReportesController', () => {
  let controller: ReportesController;
  let service: ReportesService;

  const mockReportesService = {
    obtenerEstadisticasGenerales: jest.fn(),
    obtenerDistribucionPorGrado: jest.fn(),
    obtenerDistribucionAlertas: jest.fn(),
    obtenerEstudiantesRiesgoCritico: jest.fn(),
    obtenerIntervencionesPorTipo: jest.fn(),
    obtenerComponentesRiesgoActivos: jest.fn(),
    obtenerEvolucionAlertas: jest.fn(),
    obtenerDashboardCompleto: jest.fn(),
  };

  const mockRequest = {
    user: {
      institucionId: 'inst-123',
      userId: 'user-123',
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReportesController],
      providers: [
        {
          provide: ReportesService,
          useValue: mockReportesService,
        },
      ],
    }).compile();

    controller = module.get<ReportesController>(ReportesController);
    service = module.get<ReportesService>(ReportesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  describe('obtenerEstadisticas', () => {
    it('debería llamar al servicio con institucionId correcto', async () => {
      const mockData = {
        totalEstudiantes: 50,
        totalAlertasActivas: 10,
        totalIntervenciones: 25,
        timestamp: new Date(),
      };

      mockReportesService.obtenerEstadisticasGenerales.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerEstadisticas(
        mockRequest as any,
      );

      expect(
        mockReportesService.obtenerEstadisticasGenerales,
      ).toHaveBeenCalledWith('inst-123');
      expect(resultado).toEqual(mockData);
    });
  });

  describe('obtenerDistribucionGrados', () => {
    it('debería retornar distribución de grados', async () => {
      const mockData = [
        {
          grado: '1° Básico',
          nivel: 1,
          totalEstudiantes: 30,
          totalCursos: 2,
        },
      ];

      mockReportesService.obtenerDistribucionPorGrado.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerDistribucionGrados(
        mockRequest as any,
      );

      expect(
        mockReportesService.obtenerDistribucionPorGrado,
      ).toHaveBeenCalledWith('inst-123');
      expect(resultado).toEqual(mockData);
    });
  });

  describe('obtenerDistribucionAlertas', () => {
    it('debería retornar distribución de alertas por riesgo', async () => {
      const mockData = {
        BAJO: 5,
        MEDIO: 8,
        ALTO: 12,
        CRITICO: 3,
      };

      mockReportesService.obtenerDistribucionAlertas.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerDistribucionAlertas(
        mockRequest as any,
      );

      expect(mockReportesService.obtenerDistribucionAlertas).toHaveBeenCalledWith(
        'inst-123',
      );
      expect(resultado.CRITICO).toBe(3);
    });
  });

  describe('obtenerRiesgoCritico', () => {
    it('debería retornar estudiantes en riesgo crítico', async () => {
      const mockData = [
        {
          id: 'est-1',
          nombre: 'Juan Pérez',
          email: 'juan@test.com',
          alertasActivas: 3,
        },
      ];

      mockReportesService.obtenerEstudiantesRiesgoCritico.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerRiesgoCritico(
        mockRequest as any,
      );

      expect(
        mockReportesService.obtenerEstudiantesRiesgoCritico,
      ).toHaveBeenCalledWith('inst-123');
      expect(Array.isArray(resultado)).toBe(true);
    });
  });

  describe('obtenerIntervenciones', () => {
    it('debería retornar intervenciones por tipo', async () => {
      const mockData = {
        ACADEMICA: 10,
        PSICOSOCIAL: 5,
        FAMILIAR: 8,
      };

      mockReportesService.obtenerIntervencionesPorTipo.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerIntervenciones(
        mockRequest as any,
      );

      expect(mockReportesService.obtenerIntervencionesPorTipo).toHaveBeenCalledWith(
        'inst-123',
      );
      expect(resultado).toHaveProperty('ACADEMICA');
    });
  });

  describe('obtenerComponentesRiesgo', () => {
    it('debería retornar componentes de riesgo activos', async () => {
      const mockData = [
        {
          id: 'comp-1',
          nombre: 'Ausentismo',
          descripcion: 'Asistencia regular',
          activo: true,
        },
      ];

      mockReportesService.obtenerComponentesRiesgoActivos.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerComponentesRiesgo(
        mockRequest as any,
      );

      expect(
        mockReportesService.obtenerComponentesRiesgoActivos,
      ).toHaveBeenCalledWith('inst-123');
      expect(Array.isArray(resultado)).toBe(true);
    });
  });

  describe('obtenerEvolucionAlertas', () => {
    it('debería retornar evolución de alertas en el tiempo', async () => {
      const mockData = [
        {
          fecha: '2024-01-01',
          cantidad: 5,
          nivel: 'BAJO',
        },
      ];

      mockReportesService.obtenerEvolucionAlertas.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerEvolucionAlertas(
        mockRequest as any,
      );

      expect(mockReportesService.obtenerEvolucionAlertas).toHaveBeenCalledWith(
        'inst-123',
      );
      expect(Array.isArray(resultado)).toBe(true);
    });
  });

  describe('obtenerDashboardCompleto', () => {
    it('debería retornar datos completos del dashboard', async () => {
      const mockData = {
        estadisticas: {
          totalEstudiantes: 50,
          totalAlertasActivas: 10,
          totalIntervenciones: 25,
        },
        distribucionGrados: [],
        distribucionAlertas: {},
        intervenciones: {},
      };

      mockReportesService.obtenerDashboardCompleto.mockResolvedValueOnce(
        mockData,
      );

      const resultado = await controller.obtenerDashboardCompleto(
        mockRequest as any,
      );

      expect(mockReportesService.obtenerDashboardCompleto).toHaveBeenCalledWith(
        'inst-123',
      );
      expect(resultado).toHaveProperty('estadisticas');
      expect(resultado).toHaveProperty('distribucionGrados');
    });
  });

  describe('Validación de autenticación', () => {
    it('debería extraer institucionId del JWT en el request', async () => {
      const customRequest = {
        user: {
          institucionId: 'custom-inst-456',
          userId: 'user-456',
        },
      };

      mockReportesService.obtenerEstadisticasGenerales.mockResolvedValueOnce({
        totalEstudiantes: 0,
        totalAlertasActivas: 0,
        totalIntervenciones: 0,
        timestamp: new Date(),
      });

      await controller.obtenerEstadisticas(customRequest as any);

      expect(
        mockReportesService.obtenerEstadisticasGenerales,
      ).toHaveBeenCalledWith('custom-inst-456');
    });
  });
});
