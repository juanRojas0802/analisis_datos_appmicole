import { Test, TestingModule } from '@nestjs/testing';
import { AsistenciasService } from './asistencias.service';
import { PrismaService } from '@modules/prisma/prisma.service';

describe('AsistenciasService', () => {
  let service: AsistenciasService;

  const mockPrisma = {
    asistencia: {
      upsert: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
      groupBy: jest.fn(),
    },
    estudiante: {
      findUnique: jest.fn(),
    },
    alerta: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
    nivelRiesgo: {
      findFirst: jest.fn(),
    },
    variableRiesgo: {
      findFirst: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AsistenciasService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<AsistenciasService>(AsistenciasService);
  });

  afterEach(() => jest.resetAllMocks());

  // ── registrarAsistenciaCurso ─────────────────────────────────────
  describe('registrarAsistenciaCurso', () => {
    const dto = {
      cursoId: 'curso-1',
      fecha: '2025-03-10',
      anioLectivoId: 'anio-1',
      registros: [
        { estudianteId: 'est-1', presente: true },
        { estudianteId: 'est-2', presente: false },
      ],
    };

    it('registra asistencia y retorna resumen correcto', async () => {
      mockPrisma.asistencia.upsert
        .mockResolvedValueOnce({ presente: true })
        .mockResolvedValueOnce({ presente: false });

      // verificarYGenerarAlerta para est-2 (ausente)
      mockPrisma.asistencia.count.mockResolvedValueOnce(1); // < UMBRAL_AUSENCIAS(3) → no alerta

      const result = await service.registrarAsistenciaCurso(dto, 'user-1');

      expect(result).toEqual({ total: 2, presentes: 1, ausentes: 1 });
      expect(mockPrisma.asistencia.upsert).toHaveBeenCalledTimes(2);
    });

    it('[RAMA] genera alerta cuando ausencias >= umbral y no existe alerta previa', async () => {
      const dtoAusente = {
        cursoId: 'curso-1',
        fecha: '2025-03-10',
        anioLectivoId: 'anio-1',
        registros: [{ estudianteId: 'est-2', presente: false }],
      };

      mockPrisma.asistencia.upsert.mockResolvedValueOnce({ presente: false });
      mockPrisma.asistencia.count.mockResolvedValueOnce(3); // >= UMBRAL_AUSENCIAS(3)
      mockPrisma.alerta.findFirst.mockResolvedValueOnce(null); // no alerta previa
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.nivelRiesgo.findFirst.mockResolvedValueOnce({ id: 'nivel-1' });
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce({ id: 'var-1' });
      mockPrisma.alerta.create.mockResolvedValueOnce({});

      const result = await service.registrarAsistenciaCurso(dtoAusente, 'user-1');

      expect(result.ausentes).toBe(1);
      expect(mockPrisma.alerta.create).toHaveBeenCalled();
    });

    it('[RAMA] no genera alerta si ya existe una alerta activa', async () => {
      const dtoAusente = {
        cursoId: 'curso-1',
        fecha: '2025-03-10',
        anioLectivoId: 'anio-1',
        registros: [{ estudianteId: 'est-2', presente: false }],
      };

      mockPrisma.asistencia.upsert.mockResolvedValueOnce({ presente: false });
      mockPrisma.asistencia.count.mockResolvedValueOnce(5); // >= UMBRAL
      mockPrisma.alerta.findFirst.mockResolvedValueOnce({ id: 'alerta-existente' }); // ya existe

      await service.registrarAsistenciaCurso(dtoAusente, 'user-1');

      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });

    it('[RAMA] no genera alerta si estudiante no encontrado', async () => {
      const dtoAusente = {
        cursoId: 'curso-1',
        fecha: '2025-03-10',
        anioLectivoId: 'anio-1',
        registros: [{ estudianteId: 'est-x', presente: false }],
      };

      mockPrisma.asistencia.upsert.mockResolvedValueOnce({ presente: false });
      mockPrisma.asistencia.count.mockResolvedValueOnce(5);
      mockPrisma.alerta.findFirst.mockResolvedValueOnce(null);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce(null); // no encontrado

      await service.registrarAsistenciaCurso(dtoAusente, 'user-1');

      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });

    it('[RAMA] no genera alerta si nivelRiesgo o variable no existen', async () => {
      const dtoAusente = {
        cursoId: 'curso-1',
        fecha: '2025-03-10',
        anioLectivoId: 'anio-1',
        registros: [{ estudianteId: 'est-2', presente: false }],
      };

      mockPrisma.asistencia.upsert.mockResolvedValueOnce({ presente: false });
      mockPrisma.asistencia.count.mockResolvedValueOnce(5);
      mockPrisma.alerta.findFirst.mockResolvedValueOnce(null);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.nivelRiesgo.findFirst.mockResolvedValueOnce(null); // no existe

      await service.registrarAsistenciaCurso(dtoAusente, 'user-1');

      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });
  });

  // ── obtenerAsistenciaCurso ───────────────────────────────────────
  describe('obtenerAsistenciaCurso', () => {
    it('retorna asistencias del curso en la fecha dada', async () => {
      const asistencias = [{ id: 'a-1', presente: true }];
      mockPrisma.asistencia.findMany.mockResolvedValueOnce(asistencias);

      const result = await service.obtenerAsistenciaCurso('curso-1', '2025-03-10');

      expect(result).toEqual(asistencias);
      expect(mockPrisma.asistencia.findMany).toHaveBeenCalled();
    });
  });

  // ── obtenerHistorialEstudiante ───────────────────────────────────
  describe('obtenerHistorialEstudiante', () => {
    it('retorna historial de asistencia de un estudiante', async () => {
      const historial = [{ id: 'a-1', fecha: new Date() }];
      mockPrisma.asistencia.findMany.mockResolvedValueOnce(historial);

      const result = await service.obtenerHistorialEstudiante('est-1');

      expect(result).toEqual(historial);
      expect(mockPrisma.asistencia.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { estudianteId: 'est-1' } }),
      );
    });
  });

  // ── obtenerHistorialCurso ────────────────────────────────────────
  describe('obtenerHistorialCurso', () => {
    it('[RAMA] filtra por anioLectivoId cuando se provee', async () => {
      mockPrisma.asistencia.findMany.mockResolvedValueOnce([]);

      await service.obtenerHistorialCurso('curso-1', 'anio-1');

      expect(mockPrisma.asistencia.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { cursoId: 'curso-1', anioLectivoId: 'anio-1' } }),
      );
    });

    it('[RAMA] no filtra por anioLectivoId si no se provee', async () => {
      mockPrisma.asistencia.findMany.mockResolvedValueOnce([]);

      await service.obtenerHistorialCurso('curso-1');

      expect(mockPrisma.asistencia.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { cursoId: 'curso-1' } }),
      );
    });
  });

  // ── obtenerResumenCurso ──────────────────────────────────────────
  describe('obtenerResumenCurso', () => {
    it('[RAMA] calcula porcentaje correctamente cuando total > 0', async () => {
      mockPrisma.asistencia.count
        .mockResolvedValueOnce(10) // total
        .mockResolvedValueOnce(8); // presentes
      mockPrisma.asistencia.groupBy.mockResolvedValueOnce([]);

      const result = await service.obtenerResumenCurso('curso-1');

      expect(result.total).toBe(10);
      expect(result.presentes).toBe(8);
      expect(result.ausentes).toBe(2);
      expect(result.porcentaje).toBe(80);
    });

    it('[RAMA] retorna porcentaje 0 cuando total es 0', async () => {
      mockPrisma.asistencia.count
        .mockResolvedValueOnce(0) // total
        .mockResolvedValueOnce(0); // presentes
      mockPrisma.asistencia.groupBy.mockResolvedValueOnce([]);

      const result = await service.obtenerResumenCurso('curso-1');

      expect(result.porcentaje).toBe(0);
    });

    it('[RAMA] filtra por anioLectivoId en el resumen', async () => {
      mockPrisma.asistencia.count
        .mockResolvedValueOnce(5)
        .mockResolvedValueOnce(5);
      mockPrisma.asistencia.groupBy.mockResolvedValueOnce([
        { estudianteId: 'est-1', _count: { presente: 2 } },
      ]);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({
        nombre: 'Juan', apellido: 'Pérez', documento: '123',
      });

      const result = await service.obtenerResumenCurso('curso-1', 'anio-1');

      expect(result.topAusentes).toHaveLength(1);
    });
  });

  // ── obtenerRegistrosPorFecha ─────────────────────────────────────
  describe('obtenerRegistrosPorFecha', () => {
    it('retorna fechas con registros del curso', async () => {
      const fechas = [{ fecha: new Date('2025-03-10') }];
      mockPrisma.asistencia.findMany.mockResolvedValueOnce(fechas);

      const result = await service.obtenerRegistrosPorFecha('curso-1', 'anio-1');

      expect(result).toEqual(fechas);
      expect(mockPrisma.asistencia.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { cursoId: 'curso-1', anioLectivoId: 'anio-1' } }),
      );
    });
  });
});
