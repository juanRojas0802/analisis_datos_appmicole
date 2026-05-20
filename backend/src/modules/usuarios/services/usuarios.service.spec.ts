import { Test, TestingModule } from '@nestjs/testing';
import { UsuariosService } from './usuarios.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { AuthService } from '@modules/auth/services';
import {
  ConflictException,
  NotFoundException,
} from '@common/exceptions';
import { Rol } from '@/types/enums';

describe('UsuariosService', () => {
  let service: UsuariosService;
  let prismaService: PrismaService;
  let authService: AuthService;

  const mockPrismaService = {
    usuario: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  const mockAuthService = {
    encriptarPassword: jest.fn(),
  };

  const mockUsuario = {
    id: 'user-123',
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan@institucion.edu.co',
    password: '$2b$10$encryptedpassword',
    rol: Rol.DOCENTE,
    institucionId: 'inst-123',
    activo: true,
    fechaCreacion: new Date(),
    fechaActualizacion: new Date(),
    ultimoAcceso: null,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuariosService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    service = module.get<UsuariosService>(UsuariosService);
    prismaService = module.get<PrismaService>(PrismaService);
    authService = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('crear', () => {
    it('debería crear un usuario correctamente', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan@institucion.edu.co',
        password: 'password123',
        rol: Rol.DOCENTE,
        institucionId: 'inst-123',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);
      mockAuthService.encriptarPassword.mockResolvedValueOnce(
        '$2b$10$encryptedpassword',
      );
      mockPrismaService.usuario.create.mockResolvedValueOnce(mockUsuario);

      const resultado = await service.crear(createDto, 'inst-123');

      expect(resultado).not.toHaveProperty('password');
      expect(mockPrismaService.usuario.create).toHaveBeenCalled();
    });

    it('debería lanzar ConflictException si email ya existe', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan@institucion.edu.co',
        password: 'password123',
        rol: Rol.DOCENTE,
        institucionId: 'inst-123',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(
        mockUsuario,
      );

      await expect(service.crear(createDto, 'inst-123')).rejects.toThrow(
        ConflictException,
      );
    });

    it('debería encriptar la contraseña', async () => {
      const createDto = {
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan@institucion.edu.co',
        password: 'password123',
        rol: Rol.DOCENTE,
        institucionId: 'inst-123',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);
      mockAuthService.encriptarPassword.mockResolvedValueOnce(
        '$2b$10$encryptedpassword',
      );
      mockPrismaService.usuario.create.mockResolvedValueOnce(mockUsuario);

      await service.crear(createDto, 'inst-123');

      expect(mockAuthService.encriptarPassword).toHaveBeenCalledWith(
        'password123',
      );
    });
  });

  describe('obtenerTodos', () => {
    it('debería obtener todos los usuarios de una institución', async () => {
      const usuarios = [mockUsuario];

      mockPrismaService.usuario.findMany.mockResolvedValueOnce(usuarios);

      const resultado = await service.obtenerTodos('inst-123');

      expect(resultado).toEqual(usuarios);
      expect(mockPrismaService.usuario.findMany).toHaveBeenCalledWith({
        where: { institucionId: 'inst-123' },
        select: expect.objectContaining({
          id: true,
          nombre: true,
          email: true,
          rol: true,
        }),
      });
    });

    it('debería retornar array vacío si no hay usuarios', async () => {
      mockPrismaService.usuario.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerTodos('inst-123');

      expect(resultado).toEqual([]);
    });

    it('no debería incluir campo password en la respuesta', async () => {
      const usuarioSinPassword = { ...mockUsuario };
      delete usuarioSinPassword.password;
      mockPrismaService.usuario.findMany.mockResolvedValueOnce([
        usuarioSinPassword,
      ]);

      const resultado = await service.obtenerTodos('inst-123');

      expect(resultado[0]).not.toHaveProperty('password');
    });
  });

  describe('obtenerPorId', () => {
    it('debería obtener un usuario por ID', async () => {
      const usuarioSinPassword = { ...mockUsuario };
      delete usuarioSinPassword.password;
      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(
        usuarioSinPassword,
      );

      const resultado = await service.obtenerPorId('user-123');

      expect(resultado).toEqual(usuarioSinPassword);
      expect(resultado).not.toHaveProperty('password');
    });

    it('debería lanzar NotFoundException si usuario no existe', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);

      await expect(service.obtenerPorId('user-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('actualizar', () => {
    it('debería actualizar un usuario correctamente', async () => {
      const updateDto = {
        nombre: 'Juan Carlos',
      };

      const usuarioActualizado = {
        ...mockUsuario,
        nombre: 'Juan Carlos',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUsuario);
      mockPrismaService.usuario.update.mockResolvedValueOnce(
        usuarioActualizado,
      );

      const resultado = await service.actualizar('user-123', updateDto);

      expect(resultado.nombre).toBe('Juan Carlos');
      expect(mockPrismaService.usuario.update).toHaveBeenCalled();
    });

    it('debería lanzar NotFoundException si usuario no existe', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);

      await expect(
        service.actualizar('user-inexistente', {}),
      ).rejects.toThrow(NotFoundException);
    });

    it('debería lanzar ConflictException si se intenta cambiar a email existente', async () => {
      const updateDto = {
        email: 'otro@institucion.edu.co',
      };

      const otroUsuario = {
        ...mockUsuario,
        email: 'otro@institucion.edu.co',
      };

      mockPrismaService.usuario.findUnique
        .mockResolvedValueOnce(mockUsuario)
        .mockResolvedValueOnce(otroUsuario);

      await expect(
        service.actualizar('user-123', updateDto),
      ).rejects.toThrow(ConflictException);
    });

    it('debería permitir actualizar si nuevo email es igual al actual', async () => {
      const updateDto = {
        nombre: 'Juan Carlos',
        email: 'juan@institucion.edu.co',
      };

      const usuarioActualizado = {
        ...mockUsuario,
        nombre: 'Juan Carlos',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUsuario);
      mockPrismaService.usuario.update.mockResolvedValueOnce(
        usuarioActualizado,
      );

      const resultado = await service.actualizar('user-123', updateDto);

      expect(resultado.nombre).toBe('Juan Carlos');
    });

    it('debería encriptar contraseña si se proporciona', async () => {
      const updateDto = {
        password: 'newpassword123',
      };

      const usuarioActualizado = {
        ...mockUsuario,
        password: '$2b$10$newencrypted',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUsuario);
      mockAuthService.encriptarPassword.mockResolvedValueOnce(
        '$2b$10$newencrypted',
      );
      mockPrismaService.usuario.update.mockResolvedValueOnce(usuarioActualizado);

      await service.actualizar('user-123', updateDto);

      expect(mockAuthService.encriptarPassword).toHaveBeenCalledWith(
        'newpassword123',
      );
    });

    it('debería lanzar ConflictException si el email ya está registrado', async () => {
      const updateDto = { email: 'otro@nuevo.com' };
      const otroUsuario = { id: 'user-999', email: 'otro@nuevo.com' };

      mockPrismaService.usuario.findUnique
        .mockResolvedValueOnce(mockUsuario)   // usuario actual encontrado
        .mockResolvedValueOnce(otroUsuario);  // email ya existe en otro usuario

      await expect(service.actualizar('user-123', updateDto)).rejects.toThrow(ConflictException);
    });

    it('debería actualizar sin verificar email cuando no cambia', async () => {
      const updateDto = { nombre: 'Sin cambio de email' };
      const actualizado = { ...mockUsuario, nombre: 'Sin cambio de email' };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUsuario);
      mockPrismaService.usuario.update.mockResolvedValueOnce(actualizado);

      const resultado = await service.actualizar('user-123', updateDto);

      // Solo una llamada a findUnique (no busca email duplicado)
      expect(mockPrismaService.usuario.findUnique).toHaveBeenCalledTimes(1);
      expect(resultado.nombre).toBe('Sin cambio de email');
    });

    it('debería actualizar apellido, rol y activo (cubre ramas true de esos spreads)', async () => {
      const updateDto = { apellido: 'NuevoApellido', rol: 'DOCENTE' as any, activo: false };
      const actualizado = { ...mockUsuario, apellido: 'NuevoApellido', rol: 'DOCENTE', activo: false };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUsuario);
      mockPrismaService.usuario.update.mockResolvedValueOnce(actualizado);

      await service.actualizar('user-123', updateDto);

      expect(mockPrismaService.usuario.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ apellido: 'NuevoApellido', rol: 'DOCENTE', activo: false }),
        }),
      );
    });
  });;

  describe('eliminar', () => {
    it('debería eliminar (desactivar) un usuario', async () => {
      const usuarioDesactivado = { ...mockUsuario, activo: false };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUsuario);
      mockPrismaService.usuario.update.mockResolvedValueOnce(
        usuarioDesactivado,
      );

      await service.eliminar('user-123');

      expect(mockPrismaService.usuario.update).toHaveBeenCalledWith({
        where: { id: 'user-123' },
        data: { activo: false },
      });
    });

    it('debería lanzar NotFoundException si usuario no existe', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);

      await expect(service.eliminar('user-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
