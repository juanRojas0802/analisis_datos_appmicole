import { Test, TestingModule } from '@nestjs/testing';
import { UsuariosController } from './usuarios.controller';
import { UsuariosService } from '../services';
import { Rol } from '@/types/enums';

describe('UsuariosController', () => {
  let controller: UsuariosController;
  let service: UsuariosService;

  const mockUsuariosService = {
    crear: jest.fn(),
    obtenerTodos: jest.fn(),
    obtenerPorId: jest.fn(),
    actualizar: jest.fn(),
    eliminar: jest.fn(),
  };

  const mockUsuario = {
    id: 'user-123',
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan@institucion.edu.co',
    rol: Rol.DOCENTE,
    activo: true,
    fechaCreacion: new Date(),
    fechaActualizacion: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsuariosController],
      providers: [
        {
          provide: UsuariosService,
          useValue: mockUsuariosService,
        },
      ],
    }).compile();

    controller = module.get<UsuariosController>(UsuariosController);
    service = module.get<UsuariosService>(UsuariosService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('crear', () => {
    it('debería crear un usuario', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan@institucion.edu.co',
        password: 'password123',
        rol: Rol.DOCENTE,
        institucionId: 'inst-123',
      };

      const mockRequest = { user: { institucionId: 'inst-123' } };

      mockUsuariosService.crear.mockResolvedValueOnce(mockUsuario);

      const resultado = await controller.crear(createDto, mockRequest);

      expect(resultado).toEqual(mockUsuario);
      expect(mockUsuariosService.crear).toHaveBeenCalledWith(
        createDto,
        'inst-123',
      );
    });
  });

  describe('obtenerTodos', () => {
    it('debería obtener todos los usuarios', async () => {
      const usuarios = [mockUsuario];
      const mockRequest = { user: { institucionId: 'inst-123' } };

      mockUsuariosService.obtenerTodos.mockResolvedValueOnce(usuarios);

      const resultado = await controller.obtenerTodos(mockRequest);

      expect(resultado).toEqual(usuarios);
      expect(mockUsuariosService.obtenerTodos).toHaveBeenCalledWith(
        'inst-123',
      );
    });

    it('debería retornar array vacío si no hay usuarios', async () => {
      const mockRequest = { user: { institucionId: 'inst-123' } };

      mockUsuariosService.obtenerTodos.mockResolvedValueOnce([]);

      const resultado = await controller.obtenerTodos(mockRequest);

      expect(resultado).toEqual([]);
    });
  });

  describe('obtenerPorId', () => {
    it('debería obtener un usuario por ID si es administrador', async () => {
      const mockRequest = {
        user: { id: 'user-456', rol: Rol.ADMINISTRADOR },
      };

      mockUsuariosService.obtenerPorId.mockResolvedValueOnce(mockUsuario);

      const resultado = await controller.obtenerPorId('user-123', mockRequest);

      expect(resultado).toEqual(mockUsuario);
      expect(mockUsuariosService.obtenerPorId).toHaveBeenCalledWith('user-123');
    });

    it('debería obtener su propio usuario si es el mismo', async () => {
      const mockRequest = { user: { id: 'user-123', rol: Rol.DOCENTE } };

      mockUsuariosService.obtenerPorId.mockResolvedValueOnce(mockUsuario);

      const resultado = await controller.obtenerPorId('user-123', mockRequest);

      expect(resultado).toEqual(mockUsuario);
    });

    it('debería lanzar error si intenta ver otro usuario siendo docente', async () => {
      const mockRequest = { user: { id: 'user-456', rol: Rol.DOCENTE } };

      await expect(
        controller.obtenerPorId('user-123', mockRequest),
      ).rejects.toThrow();
    });
  });

  describe('actualizar', () => {
    it('debería actualizar un usuario si es administrador', async () => {
      const updateDto = { nombre: 'Juan Carlos' };
      const mockRequest = {
        user: { id: 'user-456', rol: Rol.ADMINISTRADOR },
      };
      const usuarioActualizado = { ...mockUsuario, nombre: 'Juan Carlos' };

      mockUsuariosService.actualizar.mockResolvedValueOnce(usuarioActualizado);

      const resultado = await controller.actualizar(
        'user-123',
        updateDto,
        mockRequest,
      );

      expect(resultado).toEqual(usuarioActualizado);
      expect(mockUsuariosService.actualizar).toHaveBeenCalledWith(
        'user-123',
        updateDto,
      );
    });

    it('debería actualizar sus propios datos si es el mismo usuario', async () => {
      const updateDto = { nombre: 'Juan Carlos' };
      const mockRequest = { user: { id: 'user-123', rol: Rol.DOCENTE } };
      const usuarioActualizado = { ...mockUsuario, nombre: 'Juan Carlos' };

      mockUsuariosService.actualizar.mockResolvedValueOnce(usuarioActualizado);

      const resultado = await controller.actualizar(
        'user-123',
        updateDto,
        mockRequest,
      );

      expect(resultado).toEqual(usuarioActualizado);
    });

    it('debería lanzar error si intenta actualizar otro usuario siendo docente', async () => {
      const updateDto = { nombre: 'Juan Carlos' };
      const mockRequest = { user: { id: 'user-456', rol: Rol.DOCENTE } };

      await expect(
        controller.actualizar('user-123', updateDto, mockRequest),
      ).rejects.toThrow();
    });
  });

  describe('eliminar', () => {
    it('debería eliminar un usuario', async () => {
      mockUsuariosService.eliminar.mockResolvedValueOnce(undefined);

      const resultado = await controller.eliminar('user-123');

      expect(resultado).toEqual({ mensaje: 'Usuario eliminado correctamente' });
      expect(mockUsuariosService.eliminar).toHaveBeenCalledWith('user-123');
    });
  });
});
