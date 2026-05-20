import { Test, TestingModule } from '@nestjs/testing';
import { EstudiantesService } from './estudiantes.service';
import { PrismaService } from '../../prisma/prisma.service';
import {
  ConflictException,
  NotFoundException,
} from '@common/exceptions';
import { Sexo } from '@/types/enums';

describe('EstudiantesService', () => {
  let service: EstudiantesService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    estudiante: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    curso: {
      findUnique: jest.fn(),
    },
    acudiente: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  const mockEstudiante = {
    id: 'est-123',
    nombre: 'Juan',
    apellido: 'Pérez',
    documento: '1234567890',
    fechaNacimiento: new Date('2010-05-15'),
    sexo: 'MASCULINO',
    activo: true,
    institucionId: 'inst-123',
    cursoId: 'curso-123',
    curso: {
      id: 'curso-123',
      nombre: '6° A',
      grado: {
        id: 'grado-1',
        numero: 6,
        nombreGrado: '6°',
      },
    },
    acudientes: [],
  };

  const mockCurso = {
    id: 'curso-123',
    nombre: '6° A',
    institucionId: 'inst-123',
  };

  const mockAcudiente = {
    id: 'acudiente-123',
    nombre: 'María',
    apellido: 'Pérez',
    telefono: '3001234567',
    email: 'maria@email.com',
    parentesco: 'Madre',
    direccion: 'Calle 123',
    actuactivo: true,
    estudianteId: 'est-123',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EstudiantesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<EstudiantesService>(EstudiantesService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('crearEstudiante', () => {
    it('debería crear un estudiante correctamente', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        documento: '1234567890',
        fechaNacimiento: '2010-05-15',
        sexo: Sexo.MASCULINO,
        cursoId: 'curso-123',
      };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);
      mockPrismaService.curso.findUnique.mockResolvedValueOnce(mockCurso);
      mockPrismaService.estudiante.create.mockResolvedValueOnce(mockEstudiante);

      const resultado = await service.crearEstudiante(
        createDto,
        'inst-123',
      );

      expect(resultado).toEqual(mockEstudiante);
      expect(mockPrismaService.estudiante.create).toHaveBeenCalled();
    });

    it('debería lanzar ConflictException si documento ya existe', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        documento: '1234567890',
        fechaNacimiento: '2010-05-15',
        sexo: Sexo.MASCULINO,
        cursoId: 'curso-123',
      };

      mockPrismaService.curso.findUnique.mockResolvedValueOnce(mockCurso);
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(
        mockEstudiante,
      );

      await expect(
        service.crearEstudiante(createDto, 'inst-123'),
      ).rejects.toThrow(ConflictException);
    });

    it('debería lanzar NotFoundException si curso no existe', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        documento: '1234567890',
        fechaNacimiento: '2010-05-15',
        sexo: Sexo.MASCULINO,
        cursoId: 'curso-inexistente',
      };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);
      mockPrismaService.curso.findUnique.mockResolvedValueOnce(null);

      await expect(
        service.crearEstudiante(createDto, 'inst-123'),
      ).rejects.toThrow(NotFoundException);
    });

    it('[RAMA] usa institucionId del curso cuando no se proporciona (línea 45)', async () => {
      const createDto = {
        nombre: 'Ana',
        apellido: 'López',
        documento: '9999999',
        fechaNacimiento: '2011-01-01',
        sexo: Sexo.FEMENINO,
        cursoId: 'curso-123',
      };
      const mockCursoConInst = { ...mockCurso, institucionId: 'inst-del-curso' };

      mockPrismaService.curso.findUnique.mockResolvedValueOnce(mockCursoConInst);
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);
      mockPrismaService.estudiante.create.mockResolvedValueOnce(mockEstudiante);

      // Sin pasar institucionId (undefined)
      const resultado = await service.crearEstudiante(createDto, undefined);

      expect(resultado).toEqual(mockEstudiante);
      expect(mockPrismaService.estudiante.create).toHaveBeenCalled();
    });
  });

  describe('obtenerTodos', () => {
    it('debería obtener todos los estudiantes de una institución', async () => {
      const estudiantes = [mockEstudiante];

      mockPrismaService.estudiante.findMany.mockResolvedValueOnce(
        estudiantes,
      );

      const resultado = await service.obtenerTodos('inst-123');

      expect(resultado).toEqual(estudiantes);
      expect(mockPrismaService.estudiante.findMany).toHaveBeenCalledWith({
        where: { institucionId: 'inst-123', activo: true },
        include: {
          curso: { include: { grado: true } },
          acudientes: true,
          institucion: { select: { id: true, nombre: true, tipo: true } },
        },
        orderBy: [{ institucion: { nombre: 'asc' } }, { nombre: 'asc' }],
      });
    });

    it('debería retornar array vacío si no hay estudiantes', async () => {
      mockPrismaService.estudiante.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerTodos('inst-123');

      expect(resultado).toEqual([]);
    });

    it('[RAMA] obtiene todos sin filtro cuando no se pasa institucionId (línea 83)', async () => {
      mockPrismaService.estudiante.findMany.mockResolvedValueOnce([]);

      await service.obtenerTodos(undefined);

      expect(mockPrismaService.estudiante.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { activo: true } }),
      );
    });
  });

  describe('obtenerPorCurso', () => {
    it('debería obtener estudiantes de un curso específico', async () => {
      const estudiantes = [mockEstudiante];

      mockPrismaService.estudiante.findMany.mockResolvedValueOnce(
        estudiantes,
      );

      const resultado = await service.obtenerPorCurso('curso-123');

      expect(resultado).toEqual(estudiantes);
      expect(mockPrismaService.estudiante.findMany).toHaveBeenCalledWith({
        where: { cursoId: 'curso-123', activo: true },
        include: { acudientes: true },
        orderBy: { nombre: 'asc' },
      });
    });
  });

  describe('obtenerPorId', () => {
    it('debería obtener un estudiante por ID', async () => {
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(
        mockEstudiante,
      );

      const resultado = await service.obtenerPorId('est-123');

      expect(resultado).toEqual(mockEstudiante);
    });

    it('debería lanzar NotFoundException si estudiante no existe', async () => {
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(service.obtenerPorId('est-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('actualizarEstudiante', () => {
    it('debería actualizar estudiante correctamente', async () => {
      const updateDto = {
        nombre: 'Juan Carlos',
      };

      const estudianteActualizado = { ...mockEstudiante, nombre: 'Juan Carlos' };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(
        mockEstudiante,
      );
      mockPrismaService.estudiante.update.mockResolvedValueOnce(
        estudianteActualizado,
      );

      const resultado = await service.actualizarEstudiante('est-123', updateDto);

      expect(resultado.nombre).toBe('Juan Carlos');
      expect(mockPrismaService.estudiante.update).toHaveBeenCalled();
    });

    it('debería lanzar NotFoundException si estudiante no existe', async () => {
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(
        service.actualizarEstudiante('est-inexistente', {}),
      ).rejects.toThrow(NotFoundException);
    });

    it('[RAMA] actualiza con todos los campos (cubre spreads líneas 157-165)', async () => {
      const updateDto = {
        apellido: 'García',
        documento: '0987654321',
        fechaNacimiento: '2010-06-20',
        sexo: Sexo.FEMENINO,
        cursoId: 'curso-456',
        institucionId: 'inst-789',
        activo: false,
      };
      const actualizado = { ...mockEstudiante, ...updateDto };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(mockEstudiante);
      mockPrismaService.estudiante.update.mockResolvedValueOnce(actualizado);

      await service.actualizarEstudiante('est-123', updateDto);

      expect(mockPrismaService.estudiante.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            apellido: 'García',
            cursoId: 'curso-456',
            activo: false,
          }),
        }),
      );
    });
  });

  describe('eliminarEstudiante', () => {
    it('debería eliminar (desactivar) un estudiante', async () => {
      const estudianteDesactivado = { ...mockEstudiante, activo: false };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(
        mockEstudiante,
      );
      mockPrismaService.estudiante.update.mockResolvedValueOnce(
        estudianteDesactivado,
      );

      await service.eliminarEstudiante('est-123');

      expect(mockPrismaService.estudiante.update).toHaveBeenCalledWith({
        where: { id: 'est-123' },
        data: { activo: false },
      });
    });

    it('debería lanzar NotFoundException si estudiante no existe', async () => {
      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(service.eliminarEstudiante('est-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('crearAcudiente', () => {
    it('debería crear un acudiente para un estudiante', async () => {
      const createDto = {
        nombre: 'María',
        apellido: 'Pérez',
        telefono: '3001234567',
        email: 'maria@email.com',
        parentesco: 'Madre',
        direccion: 'Calle 123',
      };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(
        mockEstudiante,
      );
      mockPrismaService.acudiente.create.mockResolvedValueOnce(mockAcudiente);

      const resultado = await service.crearAcudiente('est-123', createDto);

      expect(resultado).toEqual(mockAcudiente);
      expect(mockPrismaService.acudiente.create).toHaveBeenCalled();
    });

    it('debería lanzar NotFoundException si estudiante no existe', async () => {
      const createDto = {
        nombre: 'María',
        apellido: 'Pérez',
        telefono: '3001234567',
        email: 'maria@email.com',
        parentesco: 'Madre',
        direccion: 'Calle 123',
      };

      mockPrismaService.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(
        service.crearAcudiente('est-inexistente', createDto),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('obtenerAcudientes', () => {
    it('debería obtener los acudientes de un estudiante', async () => {
      const acudientes = [mockAcudiente];

      mockPrismaService.acudiente.findMany.mockResolvedValueOnce(acudientes);

      const resultado = await service.obtenerAcudientes('est-123');

      expect(resultado).toEqual(acudientes);
    });

    it('debería retornar array vacío si no hay acudientes', async () => {
      mockPrismaService.acudiente.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerAcudientes('est-123');

      expect(resultado).toEqual([]);
    });
  });
  describe('actualizarAcudiente', () => {
    it('debería actualizar el acudiente correctamente', async () => {
      const dto = { telefono: '3009999999' };
      const acudienteActualizado = { ...mockAcudiente, telefono: '3009999999' };

      mockPrismaService.acudiente.findUnique.mockResolvedValueOnce(mockAcudiente);
      mockPrismaService.acudiente.update.mockResolvedValueOnce(acudienteActualizado);

      const resultado = await service.actualizarAcudiente('acud-123', dto);

      expect(resultado.telefono).toBe('3009999999');
      expect(mockPrismaService.acudiente.update).toHaveBeenCalled();
    });

    it('debería lanzar NotFoundException si acudiente no existe', async () => {
      mockPrismaService.acudiente.findUnique.mockResolvedValueOnce(null);

      await expect(service.actualizarAcudiente('acud-x', {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('eliminarAcudiente', () => {
    it('debería desactivar el acudiente (soft delete)', async () => {
      mockPrismaService.acudiente.findUnique.mockResolvedValueOnce(mockAcudiente);
      mockPrismaService.acudiente.update.mockResolvedValueOnce({ ...mockAcudiente, activo: false });

      await service.eliminarAcudiente('acud-123');

      expect(mockPrismaService.acudiente.update).toHaveBeenCalledWith({
        where: { id: 'acud-123' },
        data: { activo: false },
      });
    });

    it('debería lanzar NotFoundException si acudiente no existe', async () => {
      mockPrismaService.acudiente.findUnique.mockResolvedValueOnce(null);

      await expect(service.eliminarAcudiente('acud-x')).rejects.toThrow(NotFoundException);
    });
  });});
