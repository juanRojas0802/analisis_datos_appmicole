import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtTokenService } from './jwt.service';
import { UnauthorizedException } from '@common/exceptions/unauthorized.exception';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;
  let prismaService: PrismaService;
  let jwtTokenService: JwtTokenService;

  const mockUser = {
    id: 'user-123',
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan@institucion.edu.co',
    password: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvWFm', // hash de 'password123'
    activo: true,
    institucionId: 'inst-123',
    rol: 'DOCENTE',
    ultimoAcceso: null,
  };

  const mockPrismaService = {
    usuario: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  };

  const mockJwtTokenService = {
    generarToken: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: JwtTokenService,
          useValue: mockJwtTokenService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prismaService = module.get<PrismaService>(PrismaService);
    jwtTokenService = module.get<JwtTokenService>(JwtTokenService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('debería autenticar usuario correctamente con credenciales válidas', async () => {
      const loginDto = {
        email: 'juan@institucion.edu.co',
        password: 'password123',
      };

      // Mock de bcrypt.compare para retornar true
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUser);
      mockPrismaService.usuario.update.mockResolvedValueOnce(mockUser);
      mockJwtTokenService.generarToken.mockReturnValueOnce(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      );

      const resultado = await service.login(loginDto);

      expect(resultado).toHaveProperty('access_token');
      expect(resultado).toHaveProperty('token_type', 'Bearer');
      expect(resultado).toHaveProperty('expires_in', '7d');
      expect(resultado.usuario).toEqual({
        id: mockUser.id,
        nombre: mockUser.nombre,
        apellido: mockUser.apellido,
        email: mockUser.email,
        rol: mockUser.rol,
        institucionId: mockUser.institucionId,
      });
    });

    it('debería lanzar UnauthorizedException si usuario no existe', async () => {
      const loginDto = {
        email: 'noexiste@institucion.edu.co',
        password: 'password123',
      };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
      expect(
        mockPrismaService.usuario.findUnique,
      ).toHaveBeenCalledWith({
        where: { email: loginDto.email },
      });
    });

    it('debería lanzar UnauthorizedException si usuario está inactivo', async () => {
      const loginDto = {
        email: 'juan@institucion.edu.co',
        password: 'password123',
      };

      const usuarioInactivo = { ...mockUser, activo: false };

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(
        usuarioInactivo,
      );

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('debería lanzar UnauthorizedException si contraseña es incorrecta', async () => {
      const loginDto = {
        email: 'juan@institucion.edu.co',
        password: 'passwordIncorrecto',
      };

      // Mock de bcrypt.compare para retornar false
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(false);

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUser);

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('debería actualizar fecha de último acceso después de login exitoso', async () => {
      const loginDto = {
        email: 'juan@institucion.edu.co',
        password: 'password123',
      };

      // Mock de bcrypt.compare para retornar true
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUser);
      mockPrismaService.usuario.update.mockResolvedValueOnce(mockUser);
      mockJwtTokenService.generarToken.mockReturnValueOnce(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      );

      await service.login(loginDto);

      expect(mockPrismaService.usuario.update).toHaveBeenCalledWith({
        where: { id: mockUser.id },
        data: { ultimoAcceso: expect.any(Date) },
      });
    });

    it('debería generar token JWT con los datos correctos', async () => {
      const loginDto = {
        email: 'juan@institucion.edu.co',
        password: 'password123',
      };

      // Mock de bcrypt.compare para retornar true
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUser);
      mockPrismaService.usuario.update.mockResolvedValueOnce(mockUser);
      mockJwtTokenService.generarToken.mockReturnValueOnce(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      );

      await service.login(loginDto);

      expect(mockJwtTokenService.generarToken).toHaveBeenCalledWith(
        mockUser.id,
        mockUser.email,
        mockUser.rol,
        mockUser.institucionId,
      );
    });
  });

  describe('encriptarPassword', () => {
    it('debería encriptar una contraseña', async () => {
      const password = 'miPassword123';
      const hashedPassword = '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvWFm';

      // Mock de bcrypt.hash para retornar un hash
      (bcrypt.hash as jest.Mock).mockResolvedValueOnce(hashedPassword);

      const resultado = await service.encriptarPassword(password);

      expect(resultado).toBe(hashedPassword);
      expect(bcrypt.hash).toHaveBeenCalledWith(password, 10);
    });

    it('debería generar diferentes hashes para la misma contraseña', async () => {
      const password = 'miPassword123';
      const hash1 = '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvWFm';
      const hash2 = '$2b$10$different_hash_here_to_demonstrate_uniqueness_each_call';

      (bcrypt.hash as jest.Mock)
        .mockResolvedValueOnce(hash1)
        .mockResolvedValueOnce(hash2);

      const resultado1 = await service.encriptarPassword(password);
      const resultado2 = await service.encriptarPassword(password);

      expect(resultado1).not.toBe(resultado2);
      expect(bcrypt.hash).toHaveBeenCalledTimes(2);
    });
  });

  describe('validarPassword', () => {
    it('debería validar una contraseña correcta', async () => {
      const password = 'password123';
      const passwordHash = mockUser.password; // Hash de 'password123'

      // Mock de bcrypt.compare para retornar true
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

      const esValida = await service.validarPassword(password, passwordHash);

      expect(esValida).toBe(true);
      expect(bcrypt.compare).toHaveBeenCalledWith(password, passwordHash);
    });

    it('debería rechazar una contraseña incorrecta', async () => {
      const passwordHash = mockUser.password; // Hash de 'password123'

      // Mock de bcrypt.compare para retornar false
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(false);

      const esValida = await service.validarPassword(
        'passwordIncorrecto',
        passwordHash,
      );

      expect(esValida).toBe(false);
    });
  });
});
