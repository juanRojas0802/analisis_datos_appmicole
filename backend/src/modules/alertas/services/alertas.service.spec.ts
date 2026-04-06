import { Test, TestingModule } from '@nestjs/testing';
import { AlertasService } from './alertas.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { NotFoundException } from '@common/exceptions/not-found.exception';

describe('AlertasService', () => {
  let service: AlertasService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    estudiante: { findUnique: jest.fn() },
    variableRiesgo: { findUnique: jest.fn() },
    nivelRiesgo: { findUnique: jest.fn() },
    anioLectivo: { findUnique: jest.fn() },
    alerta: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
      groupBy: jest.fn(),
    },
  };

  const mockAlerta = {
    id: 'alert-1',
    descripcion: 'Alerta X',
    estudianteId: 'est-1',
    variableId: 'var-1',
    nivelRiesgoId: 'niv-1',
    anioLectivoId: 'anio-1',
    activa: true,
    estudiante: { id: 'est-1', nombre: 'Juan' },
    variable: { id: 'var-1', componente: { id: 'comp-1', nombre: 'Academico' } },
    nivelRiesgo: { id: 'niv-1', nivel: 'ALTO' },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AlertasService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<AlertasService>(AlertasService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('crearAlerta', () => {
    it('crea alerta correctamente', async () => {
      const dto = {
        descripcion: 'Alerta X',
        estudianteId: 'est-1',
        variableId: 'var-1',
        nivelRiesgoId: 'niv-1',
        anioLectivoId: 'anio-1',
      };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrismaService.variableRiesgo.findUnique.mockResolvedValueOnce({ id: 'var-1' });
      mockPrismaService.nivelRiesgo.findUnique.mockResolvedValueOnce({ id: 'niv-1' });
      mockPrismaService.anioLectivo.findUnique.mockResolvedValueOnce({ id: 'anio-1' });
      mockPrismaService.alerta.create.mockResolvedValueOnce(mockAlerta);

      const res = await service.crearAlerta(dto);
      expect(res).toEqual(mockAlerta);
      expect(mockPrismaService.alerta.create).toHaveBeenCalled();
    });

    it('lanza NotFoundException si estudiante no existe', async () => {
      const dto = { descripcion: 'Alerta', estudianteId: 'est-x', variableId: 'var-1', nivelRiesgoId: 'niv-1', anioLectivoId: 'anio-1' };
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearAlerta(dto)).rejects.toThrow(NotFoundException);
    });

    it('lanza NotFoundException si variable no existe', async () => {
      const dto = { descripcion: 'Alerta', estudianteId: 'est-1', variableId: 'var-x', nivelRiesgoId: 'niv-1', anioLectivoId: 'anio-1' };
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrismaService.variableRiesgo.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearAlerta(dto)).rejects.toThrow(NotFoundException);
    });

    it('lanza NotFoundException si nivel no existe', async () => {
      const dto = { descripcion: 'Alerta', estudianteId: 'est-1', variableId: 'var-1', nivelRiesgoId: 'niv-x', anioLectivoId: 'anio-1' };
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrismaService.variableRiesgo.findUnique.mockResolvedValueOnce({ id: 'var-1' });
      mockPrismaService.nivelRiesgo.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearAlerta(dto)).rejects.toThrow(NotFoundException);
    });

    it('lanza NotFoundException si año lectivo no existe', async () => {
      const dto = { descripcion: 'Alerta', estudianteId: 'est-1', variableId: 'var-1', nivelRiesgoId: 'niv-1', anioLectivoId: 'anio-x' };
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrismaService.variableRiesgo.findUnique.mockResolvedValueOnce({ id: 'var-1' });
      mockPrismaService.nivelRiesgo.findUnique.mockResolvedValueOnce({ id: 'niv-1' });
      mockPrismaService.anioLectivo.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearAlerta(dto)).rejects.toThrow(NotFoundException);
    });
  });

  describe('obtenerAlertasActivas', () => {
    it('retorna alertas activas de institucion', async () => {
      mockPrismaService.alerta.findMany.mockResolvedValueOnce([mockAlerta]);
      const res = await service.obtenerAlertasActivas('inst-123');
      expect(res).toEqual([mockAlerta]);
    });
  });

  describe('obtenerAlertasEstudiante', () => {
    it('retorna alertas de estudiante', async () => {
      mockPrismaService.alerta.findMany.mockResolvedValueOnce([mockAlerta]);
      const res = await service.obtenerAlertasEstudiante('est-1');
      expect(res).toEqual([mockAlerta]);
    });
  });

  describe('obtenerAlertaPorId', () => {
    it('retorna alerta por id', async () => {
      mockPrismaService.alerta.findUnique.mockResolvedValueOnce(mockAlerta);
      const res = await service.obtenerAlertaPorId('alert-1');
      expect(res).toEqual(mockAlerta);
    });

    it('lanza NotFoundException si no existe', async () => {
      mockPrismaService.alerta.findUnique.mockResolvedValueOnce(null);
      await expect(service.obtenerAlertaPorId('alert-x')).rejects.toThrow(NotFoundException);
    });
  });

  describe('cerrarAlerta', () => {
    it('cierra alerta correctamente', async () => {
      mockPrismaService.alerta.findUnique.mockResolvedValueOnce(mockAlerta);
      mockPrismaService.alerta.update.mockResolvedValueOnce({ ...mockAlerta, activa: false });

      const res = await service.cerrarAlerta('alert-1');
      expect(res.activa).toBe(false);
    });

    it('lanza NotFoundException si no existe', async () => {
      mockPrismaService.alerta.findUnique.mockResolvedValueOnce(null);
      await expect(service.cerrarAlerta('alert-x')).rejects.toThrow(NotFoundException);
    });
  });

  describe('obtenerEstadisticasAlertas', () => {
    it('retorna estadísticas', async () => {
      mockPrismaService.alerta.count.mockResolvedValueOnce(5);
      mockPrismaService.alerta.groupBy.mockResolvedValueOnce([{ nivelRiesgoId: 'niv-1', _count: { _all: 3 } }]);

      const res = await service.obtenerEstadisticasAlertas('inst-123');
      expect(res.totalAlertasActivas).toBe(5);
      expect(res.alertasPorNivel).toBeDefined();
    });
  });
});
