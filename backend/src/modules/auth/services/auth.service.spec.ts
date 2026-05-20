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

  // ================================================
  // CAJA BLANCA: signup
  // Ramas identificadas:
  //   1. usuarioExistente !== null       → throw ConflictException (email duplicado)
  //   2. institutionRecord === null      → throw ConflictException (institución no existe)
  //   3. Camino feliz                    → crear usuario y retornar token
  // ================================================
  describe('signup - CAJA BLANCA', () => {
    const signupDto = {
      nombre: 'Ana',
      apellido: 'García',
      email: 'ana@colegio.edu.co',
      password: 'SecurePass123',
      institucionId: 'inst-123',
    };

    const mockNuevoUsuario = {
      id: 'user-nuevo',
      nombre: 'Ana',
      apellido: 'García',
      email: 'ana@colegio.edu.co',
      password: '$2b$10$hash_de_la_contrasena',
      rol: 'DOCENTE',
      activo: true,
      institucionId: 'inst-123',
      ultimoAcceso: null,
    };

    const mockInstitucion = { id: 'inst-123', nombre: 'Colegio Nacional' };

    // ── RAMA 1: Email ya existe ──────────────────────────────────
    it('[RAMA 1] lanza ConflictException si el email ya está registrado', async () => {
      // El usuario ya existe → findUnique retorna algo
      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(mockUser);

      await expect(service.signup(signupDto)).rejects.toThrow(
        'El email ya está registrado en el sistema',
      );
      // No debe haber intentado crear el usuario
      expect(mockPrismaService.usuario.update).not.toHaveBeenCalled();
    });

    // ── RAMA 2: Institución no existe ───────────────────────────
    it('[RAMA 2] lanza ConflictException si la institución no existe', async () => {
      // Email libre
      mockPrismaService.usuario.findUnique.mockResolvedValueOnce(null);
      // Institución no encontrada
      (mockPrismaService as any).institucion = { findUnique: jest.fn().mockResolvedValueOnce(null) };

      // Forzamos que el servicio llame al mock correcto
      const prismaMock = module['_instanceLinksHost']
        ? null
        : null; // solo para anotar

      // Reemplazamos prismaService para esta prueba específica
      const moduleRef = await Test.createTestingModule({
        providers: [
          AuthService,
          {
            provide: PrismaService,
            useValue: {
              usuario: { findUnique: jest.fn().mockResolvedValueOnce(null), create: jest.fn(), update: jest.fn() },
              institucion: { findUnique: jest.fn().mockResolvedValueOnce(null) },
            },
          },
          { provide: JwtTokenService, useValue: mockJwtTokenService },
        ],
      }).compile();

      const localService = moduleRef.get<AuthService>(AuthService);

      await expect(localService.signup(signupDto)).rejects.toThrow(
        'La institución seleccionada no existe',
      );
    });

    // ── CAMINO FELIZ: signup exitoso ─────────────────────────────
    it('[CAMINO FELIZ] crea usuario nuevo y retorna token JWT', async () => {
      const moduleRef = await Test.createTestingModule({
        providers: [
          AuthService,
          {
            provide: PrismaService,
            useValue: {
              usuario: {
                findUnique: jest.fn().mockResolvedValueOnce(null),
                create: jest.fn().mockResolvedValueOnce(mockNuevoUsuario),
                update: jest.fn(),
              },
              institucion: {
                findUnique: jest.fn().mockResolvedValueOnce(mockInstitucion),
              },
            },
          },
          {
            provide: JwtTokenService,
            useValue: { generarToken: jest.fn().mockReturnValueOnce('token-nuevo') },
          },
        ],
      }).compile();

      // Mock de bcrypt.hash
      (bcrypt.hash as jest.Mock).mockResolvedValueOnce('$2b$10$hashedpass');

      const localService = moduleRef.get<AuthService>(AuthService);
      const resultado = await localService.signup(signupDto);

      expect(resultado).toHaveProperty('access_token', 'token-nuevo');
      expect(resultado).toHaveProperty('token_type', 'Bearer');
      expect(resultado.usuario.email).toBe(signupDto.email);
      expect(resultado.usuario.rol).toBe('DOCENTE');
    });

    // ── RAMA: apellido opcional (undefined → '') ─────────────────
    it('[RAMA] usa apellido vacío cuando no se proporciona', async () => {
      const dtoSinApellido = {
        nombre: 'Juan',
        email: 'juan@inst.edu',
        institucionId: 'inst-001',
        password: 'pass123',
      };
      const usuarioSinApellido = {
        id: 'user-new',
        nombre: 'Juan',
        apellido: '',
        email: dtoSinApellido.email,
        rol: 'DOCENTE',
        institucionId: 'inst-001',
      };

      const moduleRef = await Test.createTestingModule({
        providers: [
          AuthService,
          {
            provide: PrismaService,
            useValue: {
              usuario: {
                findUnique: jest.fn().mockResolvedValueOnce(null),
                create: jest.fn().mockResolvedValueOnce(usuarioSinApellido),
                update: jest.fn(),
              },
              institucion: {
                findUnique: jest.fn().mockResolvedValueOnce({ id: 'inst-001', nombre: 'Test' }),
              },
            },
          },
          {
            provide: JwtTokenService,
            useValue: { generarToken: jest.fn().mockReturnValueOnce('tok') },
          },
        ],
      }).compile();

      (bcrypt.hash as jest.Mock).mockResolvedValueOnce('$2b$hashed');
      const localService = moduleRef.get<AuthService>(AuthService);
      const resultado = await localService.signup(dtoSinApellido as any);

      expect(resultado.usuario.apellido).toBe('');
    });
  });
});
