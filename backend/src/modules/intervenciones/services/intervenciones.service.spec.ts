import { Test, TestingModule } from '@nestjs/testing';
import { IntervencionesService } from './intervenciones.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { TipoIntervencion, ResultadoIntervencion } from '@/types/enums';

describe('IntervencionesService', () => {
  let service: IntervencionesService;

  const mockPrisma = {
    estudiante: {
      findUnique: jest.fn(),
    },
    anioLectivo: {
      findUnique: jest.fn(),
    },
    intervencion: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
      groupBy: jest.fn(),
    },
  };

  const mockIntervencion = {
    id: 'int-1',
    descripcion: 'Reunión con familia',
    tipo: 'FAMILIAR',
    observaciones: 'Obs',
    resultado: 'PENDIENTE',
    estudianteId: 'est-1',
    usuarioId: 'user-1',
    anioLectivoId: 'anio-1',
    estudiante: { id: 'est-1', nombre: 'Juan' },
    usuario: { id: 'user-1', nombre: 'Prof', apellido: 'García', email: 'p@g.com', rol: 'DOCENTE' },
    anioLectivo: { id: 'anio-1', ano: 2025 },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IntervencionesService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<IntervencionesService>(IntervencionesService);
  });

  afterEach(() => jest.resetAllMocks());

  // ── crearIntervencion ────────────────────────────────────────────
  describe('crearIntervencion', () => {
    const dto: any = {
      descripcion: 'Reunión',
      tipo: 'FAMILIAR',
      estudianteId: 'est-1',
      anioLectivoId: 'anio-1',
    };

    it('[RAMA] lanza NotFoundException si estudiante no existe', async () => {
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearIntervencion(dto, 'user-1')).rejects.toThrow(NotFoundException);
      expect(mockPrisma.intervencion.create).not.toHaveBeenCalled();
    });

    it('[RAMA] lanza NotFoundException si año lectivo no existe', async () => {
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrisma.anioLectivo.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearIntervencion(dto, 'user-1')).rejects.toThrow(NotFoundException);
      expect(mockPrisma.intervencion.create).not.toHaveBeenCalled();
    });

    it('[CAMINO FELIZ] crea intervención correctamente', async () => {
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrisma.anioLectivo.findUnique.mockResolvedValueOnce({ id: 'anio-1' });
      mockPrisma.intervencion.create.mockResolvedValueOnce(mockIntervencion);

      const result = await service.crearIntervencion(dto, 'user-1');

      expect(result).toEqual(mockIntervencion);
      expect(mockPrisma.intervencion.create).toHaveBeenCalled();
    });
  });

  // ── obtenerIntervenciones ────────────────────────────────────────
  describe('obtenerIntervenciones', () => {
    it('retorna las intervenciones de la institución', async () => {
      mockPrisma.intervencion.findMany.mockResolvedValueOnce([mockIntervencion]);

      const result = await service.obtenerIntervenciones('inst-1');

      expect(result).toEqual([mockIntervencion]);
      expect(mockPrisma.intervencion.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { estudiante: { institucionId: 'inst-1' } } }),
      );
    });
  });

  // ── obtenerIntervencionesEstudiante ──────────────────────────────
  describe('obtenerIntervencionesEstudiante', () => {
    it('retorna intervenciones de un estudiante', async () => {
      mockPrisma.intervencion.findMany.mockResolvedValueOnce([mockIntervencion]);

      const result = await service.obtenerIntervencionesEstudiante('est-1');

      expect(result).toEqual([mockIntervencion]);
      expect(mockPrisma.intervencion.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { estudianteId: 'est-1' } }),
      );
    });
  });

  // ── obtenerIntervencionesUsuario ─────────────────────────────────
  describe('obtenerIntervencionesUsuario', () => {
    it('retorna intervenciones registradas por un usuario', async () => {
      mockPrisma.intervencion.findMany.mockResolvedValueOnce([mockIntervencion]);

      const result = await service.obtenerIntervencionesUsuario('user-1');

      expect(result).toEqual([mockIntervencion]);
      expect(mockPrisma.intervencion.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { usuarioId: 'user-1' } }),
      );
    });
  });

  // ── obtenerIntervencionPorId ─────────────────────────────────────
  describe('obtenerIntervencionPorId', () => {
    it('[RAMA] lanza NotFoundException si no existe', async () => {
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(null);

      await expect(service.obtenerIntervencionPorId('id-x')).rejects.toThrow(NotFoundException);
    });

    it('[RAMA] retorna la intervención encontrada', async () => {
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(mockIntervencion);

      const result = await service.obtenerIntervencionPorId('int-1');

      expect(result).toEqual(mockIntervencion);
    });
  });

  // ── actualizarIntervencion ───────────────────────────────────────
  describe('actualizarIntervencion', () => {
    it('[RAMA] lanza NotFoundException si la intervención no existe', async () => {
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(null);

      await expect(service.actualizarIntervencion('id-x', {})).rejects.toThrow(NotFoundException);
    });

    it('[CAMINO FELIZ] actualiza la intervención', async () => {
      const actualizada = { ...mockIntervencion, descripcion: 'Nueva desc' };
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(mockIntervencion);
      mockPrisma.intervencion.update.mockResolvedValueOnce(actualizada);

      const result = await service.actualizarIntervencion('int-1', { descripcion: 'Nueva desc' });

      expect(result.descripcion).toBe('Nueva desc');
      expect(mockPrisma.intervencion.update).toHaveBeenCalled();
    });

    it('[RAMA] actualiza con todos los campos presentes', async () => {
      const dtoCompleto = { descripcion: 'D', tipo: TipoIntervencion.ACADEMICA, observaciones: 'Obs', resultado: ResultadoIntervencion.PENDIENTE };
      const actualizada = { ...mockIntervencion, ...dtoCompleto };
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(mockIntervencion);
      mockPrisma.intervencion.update.mockResolvedValueOnce(actualizada);

      await service.actualizarIntervencion('int-1', dtoCompleto);

      expect(mockPrisma.intervencion.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ tipo: 'ACADEMICA', resultado: 'PENDIENTE' }),
        }),
      );
    });
  });

  // ── obtenerEstadisticasIntervenciones ────────────────────────────
  describe('obtenerEstadisticasIntervenciones', () => {
    it('retorna estadísticas de intervenciones', async () => {
      mockPrisma.intervencion.count
        .mockResolvedValueOnce(10) // total
        .mockResolvedValueOnce(6)  // completadas
        .mockResolvedValueOnce(4); // pendientes
      mockPrisma.intervencion.groupBy.mockResolvedValueOnce([
        { tipo: 'FAMILIAR', _count: 5 },
      ]);

      const result = await service.obtenerEstadisticasIntervenciones('inst-1');

      expect(result.totalIntervenciones).toBe(10);
      expect(result.intervencionesCompletadas).toBe(6);
      expect(result.intervencionesPendientes).toBe(4);
      expect(result.intervencionesPorTipo).toHaveLength(1);
    });
  });

  // ── marcarCompletada ─────────────────────────────────────────────
  describe('marcarCompletada', () => {
    it('[RAMA] lanza NotFoundException si no existe', async () => {
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(null);

      await expect(service.marcarCompletada('id-x')).rejects.toThrow(NotFoundException);
    });

    it('[CAMINO FELIZ] marca intervención como completada', async () => {
      const completada = { ...mockIntervencion, resultado: 'COMPLETADA' };
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(mockIntervencion);
      mockPrisma.intervencion.update.mockResolvedValueOnce(completada);

      const result = await service.marcarCompletada('int-1', 'Exitosa');

      expect(result.resultado).toBe('COMPLETADA');
      expect(mockPrisma.intervencion.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ resultado: 'COMPLETADA' }) }),
      );
    });

    it('[RAMA] usa observaciones vacías por defecto', async () => {
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(mockIntervencion);
      mockPrisma.intervencion.update.mockResolvedValueOnce({ ...mockIntervencion, resultado: 'COMPLETADA' });

      await service.marcarCompletada('int-1');

      expect(mockPrisma.intervencion.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ observaciones: mockIntervencion.observaciones }),
        }),
      );
    });
  });
});
