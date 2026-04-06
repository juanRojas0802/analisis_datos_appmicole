import { Test, TestingModule } from '@nestjs/testing';
import { ReportesService } from './reportes.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ReportesService', () => {
  let service: ReportesService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    estudiante: {
      count: jest.fn(),
      findMany: jest.fn(),
    },
    alerta: {
      count: jest.fn(),
      findMany: jest.fn(),
    },
    intervencion: {
      count: jest.fn(),
      groupBy: jest.fn(),
    },
    grado: {
      findMany: jest.fn(),
    },
    componenteRiesgo: {
      findMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ReportesService>(ReportesService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('obtenerEstadisticasGenerales', () => {
    it('debería retornar estadísticas generales correctamente', async () => {
      const institucionId = 'inst-123';
      
      mockPrismaService.estudiante.count.mockResolvedValueOnce(50);
      mockPrismaService.alerta.count.mockResolvedValueOnce(10);
      mockPrismaService.intervencion.count.mockResolvedValueOnce(25);

      const resultado = await service.obtenerEstadisticasGenerales(
        institucionId,
      );

      expect(resultado).toEqual({
        totalEstudiantes: 50,
        totalAlertasActivas: 10,
        totalIntervenciones: 25,
        timestamp: expect.any(Date),
      });
    });

    it('debería retornar 0 cuando no hay datos', async () => {
      const institucionId = 'inst-123';
      
      mockPrismaService.estudiante.count.mockResolvedValueOnce(0);
      mockPrismaService.alerta.count.mockResolvedValueOnce(0);
      mockPrismaService.intervencion.count.mockResolvedValueOnce(0);

      const resultado = await service.obtenerEstadisticasGenerales(
        institucionId,
      );

      expect(resultado.totalEstudiantes).toBe(0);
      expect(resultado.totalAlertasActivas).toBe(0);
      expect(resultado.totalIntervenciones).toBe(0);
    });
  });

  describe('obtenerDistribucionPorGrado', () => {
    it('debería retornar distribución por grado correctamente', async () => {
      const institucionId = 'inst-123';

      const mockGrados = [
        {
          id: 'grado-1',
          nombreGrado: '1° Básico',
          numero: 1,
          institucionId,
          cursos: [
            {
              id: 'curso-1',
              nombre: '1° A',
              gradoId: 'grado-1',
              institucionId,
              estudiantes: [{ id: 'est-1' }, { id: 'est-2' }],
            },
          ],
        },
      ];

      mockPrismaService.grado.findMany.mockResolvedValueOnce(mockGrados);

      const resultado = await service.obtenerDistribucionPorGrado(
        institucionId,
      );

      expect(resultado).toEqual([
        {
          grado: '1° Básico',
          numero: 1,
          totalEstudiantes: 2,
          totalCursos: 1,
        },
      ]);
    });

    it('debería retornar array vacío si no hay grados', async () => {
      const institucionId = 'inst-123';

      mockPrismaService.grado.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerDistribucionPorGrado(
        institucionId,
      );

      expect(resultado).toEqual([]);
    });
  });

  describe('obtenerDistribucionAlertas', () => {
    it('debería agrupar alertas por nivel de riesgo correctamente', async () => {
      const institucionId = 'inst-123';

      const mockAlertas = [
        { nivelRiesgoId: 'BAJO' },
        { nivelRiesgoId: 'BAJO' },
        { nivelRiesgoId: 'BAJO' },
        { nivelRiesgoId: 'MEDIO' },
        { nivelRiesgoId: 'ALTO' },
        { nivelRiesgoId: 'CRITICO' },
      ];

      mockPrismaService.alerta.findMany.mockResolvedValueOnce(mockAlertas);

      const resultado = await service.obtenerDistribucionAlertas(
        institucionId,
      );

      expect(resultado).toBeDefined();
      expect(resultado.BAJO).toBe(3);
      expect(resultado.MEDIO).toBe(1);
      expect(resultado.ALTO).toBe(1);
      expect(resultado.CRITICO).toBe(1);
    });

    it('debería retornar conteos en cero cuando no hay alertas', async () => {
      const institucionId = 'inst-123';

      mockPrismaService.alerta.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerDistribucionAlertas(
        institucionId,
      );

      expect(resultado.BAJO).toBe(0);
      expect(resultado.MEDIO).toBe(0);
      expect(resultado.ALTO).toBe(0);
      expect(resultado.CRITICO).toBe(0);
    });
  });

  describe('obtenerEstudiantesRiesgoCritico', () => {
    it('debería retornar estudiantes en riesgo crítico', async () => {
      const institucionId = 'inst-123';

      const mockEstudiantes = [
        {
          id: 'est-1',
          nombre: 'Juan',
          apellido: 'Pérez',
          documento: '123456',
          institucionId,
          cursoId: 'curso-1',
          alertas: [
            { id: 'alert-1', nivelRiesgoId: 'CRITICO' },
            { id: 'alert-2', nivelRiesgoId: 'ALTO' },
          ],
          curso: {
            id: 'curso-1',
            nombre: '6° A',
            grado: { id: 'grado-1', numero: 6 },
          },
        },
      ];

      mockPrismaService.estudiante.findMany.mockResolvedValueOnce(
        mockEstudiantes,
      );

      const resultado = await service.obtenerEstudiantesRiesgoCritico(
        institucionId,
        10,
      );

      expect(Array.isArray(resultado)).toBe(true);
      expect(resultado.length).toBeGreaterThan(0);
    });
  });

  describe('obtenerIntervencionesPorTipo', () => {
    it('debería agrupar intervenciones por tipo', async () => {
      const institucionId = 'inst-123';
      
      mockPrismaService.intervencion.groupBy.mockResolvedValueOnce([
        { tipo: 'ACADEMICA', _count: 10 },
        { tipo: 'PSICOSOCIAL', _count: 5 },
      ]);

      const resultado = await service.obtenerIntervencionesPorTipo(
        institucionId,
      );

      expect(resultado).toBeDefined();
    });
  });

  describe('obtenerComponentesRiesgoActivos', () => {
    it('debería retornar componentes de riesgo activos', async () => {
      const institucionId = 'inst-123';

      const mockComponentes = [
        {
          id: 'comp-1',
          nombre: 'Ausentismo',
          descripcion: 'Asistencia regular',
          institucionId,
        },
      ];

      mockPrismaService.componenteRiesgo.findMany.mockResolvedValueOnce(
        mockComponentes,
      );

      const resultado = await service.obtenerComponentesRiesgoActivos(
        institucionId,
      );

      expect(Array.isArray(resultado)).toBe(true);
      expect(resultado.length).toBe(1);
      expect(resultado[0]).toHaveProperty('nombre');
    });
  });

  describe('obtenerEvolucionAlertas', () => {
    it('debería retornar evolución de alertas en el tiempo', async () => {
      const institucionId = 'inst-123';

      const hoy = new Date();
      const mockAlertas = [
        {
          fechaCreacion: hoy,
          nivelRiesgoId: 'BAJO',
        },
      ];

      mockPrismaService.alerta.findMany.mockResolvedValueOnce(mockAlertas);

      const resultado = await service.obtenerEvolucionAlertas(institucionId);

      expect(Array.isArray(resultado)).toBe(true);
      expect(resultado.length).toBeGreaterThan(0);
      expect(resultado[0]).toHaveProperty('fecha');
      expect(resultado[0]).toHaveProperty('total');
    });
  });

  describe('obtenerDashboardCompleto', () => {
    it('debería retornar todos los datos del dashboard', async () => {
      const institucionId = 'inst-123';

      mockPrismaService.estudiante.count.mockResolvedValueOnce(50);
      mockPrismaService.alerta.count.mockResolvedValueOnce(10);
      mockPrismaService.intervencion.count.mockResolvedValueOnce(25);
      mockPrismaService.grado.findMany.mockResolvedValueOnce([]);
      
      // Primera llamada a alerta.findMany en obtenerDistribucionAlertas
      mockPrismaService.alerta.findMany.mockResolvedValueOnce([]);
      
      mockPrismaService.estudiante.findMany.mockResolvedValueOnce([]);
      mockPrismaService.intervencion.groupBy.mockResolvedValueOnce([]);
      mockPrismaService.componenteRiesgo.findMany.mockResolvedValueOnce([]);
      
      // Segunda llamada a alerta.findMany en obtenerEvolucionAlertas
      mockPrismaService.alerta.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerDashboardCompleto(institucionId);

      expect(resultado).toHaveProperty('estadisticas');
      expect(resultado).toHaveProperty('graficos');
      expect(resultado).toHaveProperty('datos');
      expect(resultado).toHaveProperty('timestamp');
      expect(resultado.estadisticas.totalEstudiantes).toBe(50);
    });
  });
});
