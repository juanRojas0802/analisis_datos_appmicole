import { Test, TestingModule } from '@nestjs/testing';
import { EstudiantesController } from './estudiantes.controller';
import { EstudiantesService } from '../services';
import { Sexo } from '@/types/enums';

describe('EstudiantesController', () => {
  let controller: EstudiantesController;
  let service: EstudiantesService;

  const mockEstudiantesService = {
    crearEstudiante: jest.fn(),
    obtenerTodos: jest.fn(),
    obtenerPorCurso: jest.fn(),
    obtenerPorId: jest.fn(),
    actualizarEstudiante: jest.fn(),
    eliminarEstudiante: jest.fn(),
    crearAcudiente: jest.fn(),
    obtenerAcudientes: jest.fn(),
    actualizarAcudiente: jest.fn(),
    eliminarAcudiente: jest.fn(),
  };

  const mockEstudiante = {
    id: 'est-123',
    nombre: 'Juan',
    apellido: 'Pérez',
    documento: '1234567890',
    activo: true,
    institucionId: 'inst-123',
    cursoId: 'curso-123',
  };

  const mockAcudiente = {
    id: 'acudiente-123',
    nombre: 'María',
    apellido: 'Pérez',
    telefono: '3001234567',
    email: 'maria@email.com',
    parentesco: 'Madre',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EstudiantesController],
      providers: [
        {
          provide: EstudiantesService,
          useValue: mockEstudiantesService,
        },
      ],
    }).compile();

    controller = module.get<EstudiantesController>(EstudiantesController);
    service = module.get<EstudiantesService>(EstudiantesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('crearEstudiante', () => {
    it('debería crear un estudiante', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        documento: '1234567890',
        fechaNacimiento: '2010-05-15',
        sexo: Sexo.MASCULINO,
        cursoId: 'curso-123',
      };

      const mockRequest = { user: { institucionId: 'inst-123' } };

      mockEstudiantesService.crearEstudiante.mockResolvedValueOnce(
        mockEstudiante,
      );

      const resultado = await controller.crearEstudiante(createDto, mockRequest);

      expect(resultado).toEqual(mockEstudiante);
      expect(mockEstudiantesService.crearEstudiante).toHaveBeenCalledWith(
        createDto,
        'inst-123',
      );
    });
  });

  describe('obtenerTodos', () => {
    it('debería obtener todos los estudiantes', async () => {
      const estudiantes = [mockEstudiante];
      const mockRequest = { user: { institucionId: 'inst-123' } };

      mockEstudiantesService.obtenerTodos.mockResolvedValueOnce(estudiantes);

      const resultado = await controller.obtenerTodos(mockRequest);

      expect(resultado).toEqual(estudiantes);
      expect(mockEstudiantesService.obtenerTodos).toHaveBeenCalledWith(
        'inst-123',
      );
    });

    it('debería retornar array vacío si no hay estudiantes', async () => {
      const mockRequest = { user: { institucionId: 'inst-123' } };

      mockEstudiantesService.obtenerTodos.mockResolvedValueOnce([]);

      const resultado = await controller.obtenerTodos(mockRequest);

      expect(resultado).toEqual([]);
    });

    it('[RAMA] ADMINISTRADOR puede ver todos los estudiantes sin filtro (línea 87)', async () => {
      const mockRequest = { user: { rol: 'ADMINISTRADOR', institucionId: 'inst-123' } };
      mockEstudiantesService.obtenerTodos.mockResolvedValueOnce([]);

      await controller.obtenerTodos(mockRequest);

      // Admin sin institucionId en query → undefined
      expect(mockEstudiantesService.obtenerTodos).toHaveBeenCalledWith(undefined);
    });

    it('[RAMA] ADMINISTRADOR filtra por institucionId cuando se pasa en query', async () => {
      const mockRequest = { user: { rol: 'ADMINISTRADOR', institucionId: 'inst-123' } };
      mockEstudiantesService.obtenerTodos.mockResolvedValueOnce([]);

      await controller.obtenerTodos(mockRequest, 'inst-filtro');

      expect(mockEstudiantesService.obtenerTodos).toHaveBeenCalledWith('inst-filtro');
    });

    it('[RAMA] obtenerTodos con cursoId delega a obtenerPorCurso', async () => {
      const mockRequest = { user: { rol: 'DOCENTE', institucionId: 'inst-123' } };
      mockEstudiantesService.obtenerPorCurso.mockResolvedValueOnce([mockEstudiante]);

      await controller.obtenerTodos(mockRequest, undefined, 'curso-abc');

      expect(mockEstudiantesService.obtenerPorCurso).toHaveBeenCalledWith('curso-abc');
    });
  });

  describe('obtenerPorId', () => {
    it('debería obtener un estudiante por ID', async () => {
      mockEstudiantesService.obtenerPorId.mockResolvedValueOnce(mockEstudiante);

      const resultado = await controller.obtenerPorId('est-123');

      expect(resultado).toEqual(mockEstudiante);
      expect(mockEstudiantesService.obtenerPorId).toHaveBeenCalledWith(
        'est-123',
      );
    });
  });

  describe('actualizarEstudiante', () => {
    it('debería actualizar un estudiante', async () => {
      const updateDto = { nombre: 'Juan Carlos' };
      const estudianteActualizado = { ...mockEstudiante, nombre: 'Juan Carlos' };

      mockEstudiantesService.actualizarEstudiante.mockResolvedValueOnce(
        estudianteActualizado,
      );

      const resultado = await controller.actualizarEstudiante(
        'est-123',
        updateDto,
      );

      expect(resultado).toEqual(estudianteActualizado);
      expect(mockEstudiantesService.actualizarEstudiante).toHaveBeenCalledWith(
        'est-123',
        updateDto,
      );
    });
  });

  describe('eliminarEstudiante', () => {
    it('debería eliminar un estudiante', async () => {
      mockEstudiantesService.eliminarEstudiante.mockResolvedValueOnce(
        undefined,
      );

      const resultado = await controller.eliminarEstudiante('est-123');

      expect(resultado).toEqual({ mensaje: 'Estudiante eliminado correctamente' });
      expect(mockEstudiantesService.eliminarEstudiante).toHaveBeenCalledWith(
        'est-123',
      );
    });
  });

  describe('crearAcudiente', () => {
    it('debería crear un acudiente', async () => {
      const createDto = {
        nombre: 'María',
        apellido: 'Pérez',
        telefono: '3001234567',
        email: 'maria@email.com',
        parentesco: 'Madre',
        direccion: 'Calle 123',
      };

      mockEstudiantesService.crearAcudiente.mockResolvedValueOnce(mockAcudiente);

      const resultado = await controller.crearAcudiente('est-123', createDto);

      expect(resultado).toEqual(mockAcudiente);
      expect(mockEstudiantesService.crearAcudiente).toHaveBeenCalledWith(
        'est-123',
        createDto,
      );
    });
  });

  describe('obtenerAcudientes', () => {
    it('debería obtener los acudientes de un estudiante', async () => {
      const acudientes = [mockAcudiente];

      mockEstudiantesService.obtenerAcudientes.mockResolvedValueOnce(
        acudientes,
      );

      const resultado = await controller.obtenerAcudientes('est-123');

      expect(resultado).toEqual(acudientes);
      expect(mockEstudiantesService.obtenerAcudientes).toHaveBeenCalledWith(
        'est-123',
      );
    });
  });

  describe('actualizarAcudiente', () => {
    it('debería actualizar un acudiente', async () => {
      const updateDto = { nombre: 'María Claudia' };
      const acudienteActualizado = { ...mockAcudiente, nombre: 'María Claudia' };

      mockEstudiantesService.actualizarAcudiente.mockResolvedValueOnce(
        acudienteActualizado,
      );

      const resultado = await controller.actualizarAcudiente(
        'acudiente-123',
        updateDto,
      );

      expect(resultado).toEqual(acudienteActualizado);
      expect(mockEstudiantesService.actualizarAcudiente).toHaveBeenCalledWith(
        'acudiente-123',
        updateDto,
      );
    });
  });

  describe('eliminarAcudiente', () => {
    it('debería eliminar un acudiente', async () => {
      mockEstudiantesService.eliminarAcudiente.mockResolvedValueOnce(
        undefined,
      );

      const resultado = await controller.eliminarAcudiente('acudiente-123');

      expect(resultado).toEqual({ mensaje: 'Acudiente eliminado correctamente' });
      expect(mockEstudiantesService.eliminarAcudiente).toHaveBeenCalledWith(
        'acudiente-123',
      );
    });
  });
});
