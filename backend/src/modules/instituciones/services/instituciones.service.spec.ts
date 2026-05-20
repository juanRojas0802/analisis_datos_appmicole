import { Test, TestingModule } from '@nestjs/testing';
import { InstitucionesService } from './instituciones.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import {
  ConflictException,
  NotFoundException,
} from '@common/exceptions';
import { TipoInstitucion } from '@/types/enums';

describe('InstitucionesService', () => {
  let service: InstitucionesService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    institucion: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  const mockInstitucion = {
    id: 'inst-123',
    nombre: 'Colegio San José',
    codigoDane: '108001000001',
    tipo: TipoInstitucion.PUBLICA,
    direccion: 'Carrera 123 # 456',
    telefono: '3012345678',
    activa: true,
    fechaCreacion: new Date(),
    fechaActualizacion: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InstitucionesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<InstitucionesService>(InstitucionesService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('crear', () => {
    it('debería crear una institución correctamente', async () => {
      const createDto = {
        nombre: 'Colegio San José',
        codigoDane: '108001000001',
        tipo: TipoInstitucion.PUBLICA,
        direccion: 'Carrera 123 # 456',
        telefono: '3012345678',
      };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(null);
      mockPrismaService.institucion.create.mockResolvedValueOnce(mockInstitucion);

      const resultado = await service.crear(createDto);

      expect(resultado).toEqual(mockInstitucion);
      expect(mockPrismaService.institucion.create).toHaveBeenCalled();
    });

    it('debería lanzar ConflictException si nombre ya existe', async () => {
      const createDto = {
        nombre: 'Colegio San José',
        codigoDane: '108001000001',
        tipo: TipoInstitucion.PUBLICA,
        direccion: 'Carrera 123 # 456',
        telefono: '3012345678',
      };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(
        mockInstitucion,
      );

      await expect(service.crear(createDto)).rejects.toThrow(ConflictException);
    });
  });

  describe('obtenerTodas', () => {
    it('debería obtener todas las instituciones', async () => {
      const instituciones = [mockInstitucion];

      mockPrismaService.institucion.findMany.mockResolvedValueOnce(
        instituciones,
      );

      const resultado = await service.obtenerTodas();

      expect(resultado).toEqual(instituciones);
      expect(mockPrismaService.institucion.findMany).toHaveBeenCalledWith({
        where: { activa: true },
        orderBy: { fechaCreacion: 'desc' },
      });
    });

    it('debería retornar array vacío si no hay instituciones', async () => {
      mockPrismaService.institucion.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerTodas();

      expect(resultado).toEqual([]);
    });
  });

  describe('obtenerPorId', () => {
    it('debería obtener una institución por ID con sus relaciones', async () => {
      const institucionConRelaciones = {
        ...mockInstitucion,
        usuarios: [],
        estudiantes: [],
        cursos: [],
      };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(
        institucionConRelaciones,
      );

      const resultado = await service.obtenerPorId('inst-123');

      expect(resultado).toEqual(institucionConRelaciones);
      expect(mockPrismaService.institucion.findUnique).toHaveBeenCalledWith({
        where: { id: 'inst-123' },
        include: expect.any(Object),
      });
    });

    it('debería lanzar NotFoundException si institución no existe', async () => {
      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(null);

      await expect(service.obtenerPorId('inst-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('actualizar', () => {
    it('debería actualizar una institución correctamente', async () => {
      const updateDto = {
        nombre: 'Colegio San José Actualizado',
      };

      const institucionActualizada = {
        ...mockInstitucion,
        nombre: 'Colegio San José Actualizado',
      };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(
        mockInstitucion,
      );
      mockPrismaService.institucion.update.mockResolvedValueOnce(
        institucionActualizada,
      );

      const resultado = await service.actualizar('inst-123', updateDto);

      expect(resultado.nombre).toBe('Colegio San José Actualizado');
      expect(mockPrismaService.institucion.update).toHaveBeenCalled();
    });

    it('debería lanzar NotFoundException si institución no existe', async () => {
      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(null);

      await expect(
        service.actualizar('inst-inexistente', {}),
      ).rejects.toThrow(NotFoundException);
    });

    it('debería lanzar ConflictException si se intenta cambiar a nombre existente', async () => {
      const updateDto = {
        nombre: 'Otra Institución',
      };

      const otraInstitucion = {
        ...mockInstitucion,
        nombre: 'Otra Institución',
      };

      mockPrismaService.institucion.findUnique
        .mockResolvedValueOnce(mockInstitucion)
        .mockResolvedValueOnce(otraInstitucion);

      await expect(
        service.actualizar('inst-123', updateDto),
      ).rejects.toThrow(ConflictException);
    });

    it('debería permitir actualizar si nuevo nombre es igual al actual', async () => {
      const updateDto = {
        nombre: 'Colegio San José',
        direccion: 'Nueva dirección',
      };

      const institucionActualizada = {
        ...mockInstitucion,
        direccion: 'Nueva dirección',
      };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(
        mockInstitucion,
      );
      mockPrismaService.institucion.update.mockResolvedValueOnce(
        institucionActualizada,
      );

      const resultado = await service.actualizar('inst-123', updateDto);

      expect(resultado.direccion).toBe('Nueva dirección');
    });
    it('debería lanzar ConflictException si el nuevo nombre ya existe en otra institución', async () => {
      const updateDto = { nombre: 'Colegio Existente' };
      const otraInstitucion = { id: 'inst-999', nombre: 'Colegio Existente' };

      mockPrismaService.institucion.findUnique
        .mockResolvedValueOnce(mockInstitucion) // primera búsqueda: encontrado
        .mockResolvedValueOnce(otraInstitucion); // segunda búsqueda: nombre ya existe

      await expect(service.actualizar('inst-123', updateDto)).rejects.toThrow(ConflictException);
    });

    it('[RAMA] actualiza con todos los campos opcionales (cubre spreads líneas 119-123)', async () => {
      const updateDto = {
        codigoDane: '111222333',
        tipo: 'PRIVADA' as any,
        direccion: 'Calle 10 # 20-30',
        telefono: '3001234567',
        activa: false,
      };
      const actualizada = { ...mockInstitucion, ...updateDto };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(mockInstitucion);
      mockPrismaService.institucion.update.mockResolvedValueOnce(actualizada);

      await service.actualizar('inst-123', updateDto);

      expect(mockPrismaService.institucion.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            codigoDane: '111222333',
            tipo: 'PRIVADA',
            activa: false,
          }),
        }),
      );
    });
  });

  describe('eliminar', () => {
    it('debería eliminar (desactivar) una institución', async () => {
      const institucionDesactivada = { ...mockInstitucion, activa: false };

      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(
        mockInstitucion,
      );
      mockPrismaService.institucion.update.mockResolvedValueOnce(
        institucionDesactivada,
      );

      await service.eliminar('inst-123');

      expect(mockPrismaService.institucion.update).toHaveBeenCalledWith({
        where: { id: 'inst-123' },
        data: { activa: false },
      });
    });

    it('debería lanzar NotFoundException si institución no existe', async () => {
      mockPrismaService.institucion.findUnique.mockResolvedValueOnce(null);

      await expect(service.eliminar('inst-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
