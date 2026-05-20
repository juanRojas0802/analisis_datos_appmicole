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

      // El servicio usa estudiante.count para cada uno de los 6 grados (6-11)
      mockPrismaService.estudiante.count.mockResolvedValueOnce(5); // Sexto
      mockPrismaService.estudiante.count.mockResolvedValueOnce(3); // Séptimo
      mockPrismaService.estudiante.count.mockResolvedValueOnce(4); // Octavo
      mockPrismaService.estudiante.count.mockResolvedValueOnce(2); // Noveno
      mockPrismaService.estudiante.count.mockResolvedValueOnce(6); // Décimo
      mockPrismaService.estudiante.count.mockResolvedValueOnce(1); // Undécimo

      const resultado = await service.obtenerDistribucionPorGrado(
        institucionId,
      );

      expect(resultado.length).toBe(6);
      expect(resultado[0]).toEqual({ grado: 'Sexto', numero: 6, totalEstudiantes: 5 });
      expect(resultado[5]).toEqual({ grado: 'Undécimo', numero: 11, totalEstudiantes: 1 });
    });

    it('debería retornar los 6 grados con 0 estudiantes cuando no hay matriculados', async () => {
      const institucionId = 'inst-123';

      // El servicio siempre retorna los 6 grados fijos (6-11); mock 6 llamadas a estudiante.count
      for (let i = 0; i < 6; i++) {
        mockPrismaService.estudiante.count.mockResolvedValueOnce(0);
      }

      const resultado = await service.obtenerDistribucionPorGrado(
        institucionId,
      );

      expect(resultado.length).toBe(6);
      expect(resultado.every((g: any) => g.totalEstudiantes === 0)).toBe(true);
    });
  });

  describe('obtenerDistribucionAlertas', () => {
    it('debería agrupar alertas por nivel de riesgo correctamente', async () => {
      const institucionId = 'inst-123';

      const mockAlertas = [
        { nivelRiesgo: { nombre: 'BAJO' } },
        { nivelRiesgo: { nombre: 'BAJO' } },
        { nivelRiesgo: { nombre: 'BAJO' } },
        { nivelRiesgo: { nombre: 'MEDIO' } },
        { nivelRiesgo: { nombre: 'ALTO' } },
        { nivelRiesgo: { nombre: 'CRITICO' } },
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

    it('debería ignorar alertas con nivelRiesgo nulo o nivel desconocido', async () => {
      const institucionId = 'inst-123';
      const mockAlertas = [
        { nivelRiesgo: null },
        { nivelRiesgo: { nombre: 'DESCONOCIDO' } },
        { nivelRiesgo: { nombre: 'BAJO' } },
      ];
      mockPrismaService.alerta.findMany.mockResolvedValueOnce(mockAlertas);

      const resultado = await service.obtenerDistribucionAlertas(institucionId);

      expect(resultado.BAJO).toBe(1);
      expect(resultado.MEDIO).toBe(0);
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
            { id: 'alert-1', nivelRiesgo: { nombre: 'CRITICO' } },
            { id: 'alert-2', nivelRiesgo: { nombre: 'ALTO' } },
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

    it('debería ordenar estudiantes por número de alertas altas (cubre comparador sort)', async () => {
      const institucionId = 'inst-123';
      const mockEstudiantes = [
        {
          id: 'est-1',
          nombre: 'Juan',
          apellido: 'Pérez',
          documento: '111',
          institucionId,
          cursoId: 'curso-1',
          alertas: [
            { id: 'a1', nivelRiesgo: { nombre: 'ALTO' } },
          ],
          curso: { id: 'curso-1', nombre: '6° A', grado: { id: 'g1', numero: 6 } },
        },
        {
          id: 'est-2',
          nombre: 'María',
          apellido: 'García',
          documento: '222',
          institucionId,
          cursoId: 'curso-1',
          alertas: [
            { id: 'a2', nivelRiesgo: { nombre: 'CRITICO' } },
            { id: 'a3', nivelRiesgo: { nombre: 'ALTO' } },
          ],
          curso: { id: 'curso-1', nombre: '6° A', grado: { id: 'g1', numero: 6 } },
        },
      ];

      mockPrismaService.estudiante.findMany.mockResolvedValueOnce(mockEstudiantes);

      const resultado = await service.obtenerEstudiantesRiesgoCritico(institucionId, 10);

      expect(Array.isArray(resultado)).toBe(true);
      // Est-2 tiene 2 alertas altas, debe aparecer primero
      expect(resultado[0].id).toBe('est-2');
    });

    it('[RAMA] usa valor por defecto de limit cuando no se pasa (línea 120)', async () => {
      mockPrismaService.estudiante.findMany.mockResolvedValueOnce([]);

      // No se pasa limit — usa el default 10
      const resultado = await service.obtenerEstudiantesRiesgoCritico('inst-123');

      expect(Array.isArray(resultado)).toBe(true);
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
