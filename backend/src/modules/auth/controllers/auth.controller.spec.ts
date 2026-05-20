import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from '../services';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    login: jest.fn(),
    signup: jest.fn(),
  };

  const mockLoginDto = {
    email: 'juan@institucion.edu.co',
    password: 'password123',
  };

  const mockLoginResponse = {
    access_token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMyJ9.xyz',
    token_type: 'Bearer',
    expires_in: '7d',
    usuario: {
      id: 'user-123',
      nombre: 'Juan',
      apellido: 'Pérez',
      email: 'juan@institucion.edu.co',
      rol: 'DOCENTE',
      institucionId: 'inst-456',
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  describe('login', () => {
    it('debería autenticar un usuario y retornar token JWT', async () => {
      mockAuthService.login.mockResolvedValueOnce(mockLoginResponse);

      const resultado = await controller.login(mockLoginDto);

      expect(resultado).toEqual(mockLoginResponse);
      expect(mockAuthService.login).toHaveBeenCalledWith(mockLoginDto);
    });

    it('debería retornar response con access_token', async () => {
      mockAuthService.login.mockResolvedValueOnce(mockLoginResponse);

      const resultado = await controller.login(mockLoginDto);

      expect(resultado).toHaveProperty('access_token');
      expect(typeof resultado.access_token).toBe('string');
    });

    it('debería retornar response con token_type Bearer', async () => {
      mockAuthService.login.mockResolvedValueOnce(mockLoginResponse);

      const resultado = await controller.login(mockLoginDto);

      expect(resultado.token_type).toBe('Bearer');
    });

    it('debería retornar información del usuario autenticado', async () => {
      mockAuthService.login.mockResolvedValueOnce(mockLoginResponse);

      const resultado = await controller.login(mockLoginDto);

      expect(resultado.usuario).toEqual({
        id: 'user-123',
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan@institucion.edu.co',
        rol: 'DOCENTE',
        institucionId: 'inst-456',
      });
    });

    it('debería enviar credenciales correctas al servicio', async () => {
      mockAuthService.login.mockResolvedValueOnce(mockLoginResponse);

      await controller.login(mockLoginDto);

      expect(mockAuthService.login).toHaveBeenCalledWith({
        email: 'juan@institucion.edu.co',
        password: 'password123',
      });
    });

    it('debería propagar excepciones del servicio', async () => {
      const error = new Error('Email o contraseña incorrectos');

      mockAuthService.login.mockRejectedValueOnce(error);

      await expect(controller.login(mockLoginDto)).rejects.toThrow(error);
    });

    it('debería retornar expires_in de 7 días', async () => {
      mockAuthService.login.mockResolvedValueOnce(mockLoginResponse);

      const resultado = await controller.login(mockLoginDto);

      expect(resultado.expires_in).toBe('7d');
    });
  });
  describe('signup', () => {
    const mockSignupDto = {
      nombre: 'María López',
      email: 'maria@colegio.edu.co',
      password: 'pass123',
      institucionId: 'inst-456',
    };
    const mockSignupResponse = {
      access_token: 'new-jwt-token',
      token_type: 'Bearer',
      expires_in: '7d',
      usuario: {
        id: 'user-new',
        nombre: 'María López',
        apellido: '',
        email: 'maria@colegio.edu.co',
        rol: 'DOCENTE',
        institucionId: 'inst-456',
      },
    };

    it('debería registrar nuevo usuario y retornar token', async () => {
      mockAuthService.signup.mockResolvedValueOnce(mockSignupResponse);

      const resultado = await controller.signup(mockSignupDto as any);

      expect(resultado).toEqual(mockSignupResponse);
      expect(mockAuthService.signup).toHaveBeenCalledWith(mockSignupDto);
    });

    it('debería propagar excepciones del servicio en signup', async () => {
      mockAuthService.signup.mockRejectedValueOnce(new Error('Email ya registrado'));

      await expect(controller.signup(mockSignupDto as any)).rejects.toThrow('Email ya registrado');
    });
  });});
