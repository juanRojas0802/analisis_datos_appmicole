import { Test, TestingModule } from '@nestjs/testing';
import { AcademicaService } from './academica.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException, NotFoundException } from '@common/exceptions';
import { TipoInstitucion } from '@/types/enums';

describe('AcademicaService', () => {
  let service: AcademicaService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    grado: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    curso: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    anioLectivo: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  const mockGrado = {
    id: 'grado-1',
    numero: 6,
    nombreGrado: '6°',
    institucionId: 'inst-123',
    cursos: [],
  };

  const mockCurso = {
    id: 'curso-1',
    nombre: '6° A',
    gradoId: 'grado-1',
    institucionId: 'inst-123',
    grado: mockGrado,
    estudiantes: [],
  };

  const mockAnio = {
    id: 'anio-1',
    ano: 2024,
    fechaInicio: new Date('2024-01-01'),
    fechaFin: new Date('2024-12-31'),
    institucionId: 'inst-123',
    activo: true,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AcademicaService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<AcademicaService>(AcademicaService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('crearGrado', () => {
    it('crea grado correctamente', async () => {
      const dto = { numero: 6, nombreGrado: '6°' };
      mockPrismaService.grado.findFirst.mockResolvedValueOnce(null);
      mockPrismaService.grado.create.mockResolvedValueOnce(mockGrado);

      const res = await service.crearGrado(dto, 'inst-123');
      expect(res).toEqual(mockGrado);
      expect(mockPrismaService.grado.create).toHaveBeenCalled();
    });

    it('lanza ConflictException si grado existe', async () => {
      const dto = { numero: 6, nombreGrado: '6°' };
      mockPrismaService.grado.findFirst.mockResolvedValueOnce(mockGrado);

      await expect(service.crearGrado(dto, 'inst-123')).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('obtenerGrados', () => {
    it('retorna lista de grados', async () => {
      mockPrismaService.grado.findMany.mockResolvedValueOnce([mockGrado]);
      const res = await service.obtenerGrados('inst-123');
      expect(res).toEqual([mockGrado]);
    });
  });

  describe('obtenerGradoPorId', () => {
    it('retorna grado por id', async () => {
      mockPrismaService.grado.findUnique.mockResolvedValueOnce(mockGrado);
      const res = await service.obtenerGradoPorId('grado-1');
      expect(res).toEqual(mockGrado);
    });

    it('lanza NotFoundException si no existe', async () => {
      mockPrismaService.grado.findUnique.mockResolvedValueOnce(null);
      await expect(service.obtenerGradoPorId('grado-x')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('crearCurso', () => {
    it('crea curso cuando grado existe', async () => {
      const dto = { nombre: '6° A', gradoId: 'grado-1' };
      mockPrismaService.grado.findUnique.mockResolvedValueOnce(mockGrado);
      mockPrismaService.curso.findFirst.mockResolvedValueOnce(null);
      mockPrismaService.curso.create.mockResolvedValueOnce(mockCurso);

      const res = await service.crearCurso(dto, 'inst-123');
      expect(res).toEqual(mockCurso);
      expect(mockPrismaService.curso.create).toHaveBeenCalled();
    });

    it('lanza NotFoundException si grado no existe o no pertenece', async () => {
      const dto = { nombre: '6° A', gradoId: 'grado-x' };
      mockPrismaService.grado.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearCurso(dto, 'inst-123')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('lanza ConflictException si curso ya existe', async () => {
      const dto = { nombre: '6° A', gradoId: 'grado-1' };
      mockPrismaService.grado.findUnique.mockResolvedValueOnce(mockGrado);
      mockPrismaService.curso.findFirst.mockResolvedValueOnce(mockCurso);

      await expect(service.crearCurso(dto, 'inst-123')).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('obtenerCursos', () => {
    it('retorna cursos de institucion', async () => {
      mockPrismaService.curso.findMany.mockResolvedValueOnce([mockCurso]);
      const res = await service.obtenerCursos('inst-123');
      expect(res).toEqual([mockCurso]);
    });
  });

  describe('obtenerCursosPorGrado', () => {
    it('retorna cursos por grado', async () => {
      mockPrismaService.curso.findMany.mockResolvedValueOnce([mockCurso]);
      const res = await service.obtenerCursosPorGrado('grado-1');
      expect(res).toEqual([mockCurso]);
    });
  });

  describe('obtenerCursoPorId', () => {
    it('retorna curso si existe', async () => {
      mockPrismaService.curso.findUnique.mockResolvedValueOnce(mockCurso);
      const res = await service.obtenerCursoPorId('curso-1');
      expect(res).toEqual(mockCurso);
    });

    it('lanza NotFoundException si no existe', async () => {
      mockPrismaService.curso.findUnique.mockResolvedValueOnce(null);
      await expect(service.obtenerCursoPorId('curso-x')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('actualizarCurso', () => {
    it('actualiza curso correctamente', async () => {
      mockPrismaService.curso.findUnique.mockResolvedValueOnce(mockCurso);
      mockPrismaService.curso.update.mockResolvedValueOnce({
        ...mockCurso,
        nombre: '6° B',
      });

      const res = await service.actualizarCurso('curso-1', '6° B');
      expect(res.nombre).toBe('6° B');
    });

    it('lanza NotFoundException si curso no existe', async () => {
      mockPrismaService.curso.findUnique.mockResolvedValueOnce(null);
      await expect(service.actualizarCurso('curso-x', 'nuevo')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('crearAnioLectivo', () => {
    it('crea año lectivo correctamente', async () => {
      const dto = { ano: 2025, fechaInicio: '2025-01-01', fechaFin: '2025-12-31' };
      mockPrismaService.anioLectivo.findFirst.mockResolvedValueOnce(null);
      mockPrismaService.anioLectivo.create.mockResolvedValueOnce(mockAnio);

      const res = await service.crearAnioLectivo(dto, 'inst-123');
      expect(res).toEqual(mockAnio);
    });

    it('lanza ConflictException si año ya existe', async () => {
      const dto = { ano: 2024, fechaInicio: '2024-01-01', fechaFin: '2024-12-31' };
      mockPrismaService.anioLectivo.findFirst.mockResolvedValueOnce(mockAnio);

      await expect(service.crearAnioLectivo(dto, 'inst-123')).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('obtenerAniosLectivos', () => {
    it('retorna años lectivos', async () => {
      mockPrismaService.anioLectivo.findMany.mockResolvedValueOnce([mockAnio]);
      const res = await service.obtenerAniosLectivos('inst-123');
      expect(res).toEqual([mockAnio]);
    });
  });

  describe('obtenerAnioLectivoActivo', () => {
    it('retorna año activo', async () => {
      mockPrismaService.anioLectivo.findFirst.mockResolvedValueOnce(mockAnio);
      const res = await service.obtenerAnioLectivoActivo('inst-123');
      expect(res).toEqual(mockAnio);
    });
  });

  describe('obtenerAnioLectivoPorId', () => {
    it('retorna año por id', async () => {
      mockPrismaService.anioLectivo.findUnique.mockResolvedValueOnce(mockAnio);
      const res = await service.obtenerAnioLectivoPorId('anio-1');
      expect(res).toEqual(mockAnio);
    });

    it('lanza NotFoundException si no existe', async () => {
      mockPrismaService.anioLectivo.findUnique.mockResolvedValueOnce(null);
      await expect(service.obtenerAnioLectivoPorId('anio-x')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('actualizarAnioLectivo', () => {
    it('actualiza año lectivo correctamente', async () => {
      const updated = { ...mockAnio, ano: 2026 };
      mockPrismaService.anioLectivo.findUnique.mockResolvedValueOnce(mockAnio);
      mockPrismaService.anioLectivo.update.mockResolvedValueOnce(updated);

      const res = await service.actualizarAnioLectivo('anio-1', { ano: 2026 });
      expect(res.ano).toBe(2026);
    });

    it('lanza NotFoundException si no existe', async () => {
      mockPrismaService.anioLectivo.findUnique.mockResolvedValueOnce(null);
      await expect(
        service.actualizarAnioLectivo('anio-x', { ano: 2026 }),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
