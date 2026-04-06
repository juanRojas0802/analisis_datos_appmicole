import { Test, TestingModule } from '@nestjs/testing';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { JwtTokenService } from './jwt.service';

describe('JwtTokenService', () => {
  let service: JwtTokenService;
  let nestJwtService: NestJwtService;

  const mockNestJwtService = {
    sign: jest.fn(),
    verify: jest.fn(),
    decode: jest.fn(),
  };

  const mockPayload = {
    sub: 'user-123',
    email: 'juan@institucion.edu.co',
    rol: 'DOCENTE',
    institucionId: 'inst-456',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtTokenService,
        {
          provide: NestJwtService,
          useValue: mockNestJwtService,
        },
      ],
    }).compile();

    service = module.get<JwtTokenService>(JwtTokenService);
    nestJwtService = module.get<NestJwtService>(NestJwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('generarToken', () => {
    it('debería generar un token JWT válido', () => {
      const token =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMyIsImVtYWlsIjoianVhbkBpbnN0aXR1Y2lvbi5lZHUuY28iLCJyb2wiOiJET0NFTlRFIiwiaW5zdGl0dWNpb25JZCI6Imluc3QtNDU2In0.xyz';

      mockNestJwtService.sign.mockReturnValueOnce(token);

      const resultado = service.generarToken(
        mockPayload.sub,
        mockPayload.email,
        mockPayload.rol,
        mockPayload.institucionId,
      );

      expect(resultado).toBe(token);
      expect(mockNestJwtService.sign).toHaveBeenCalledWith({
        sub: mockPayload.sub,
        email: mockPayload.email,
        rol: mockPayload.rol,
        institucionId: mockPayload.institucionId,
      });
    });

    it('debería incluir todos los campos del payload en el token', () => {
      mockNestJwtService.sign.mockReturnValueOnce('token-value');

      service.generarToken(
        mockPayload.sub,
        mockPayload.email,
        mockPayload.rol,
        mockPayload.institucionId,
      );

      const callArgs = mockNestJwtService.sign.mock.calls[0][0];

      expect(callArgs).toHaveProperty('sub', mockPayload.sub);
      expect(callArgs).toHaveProperty('email', mockPayload.email);
      expect(callArgs).toHaveProperty('rol', mockPayload.rol);
      expect(callArgs).toHaveProperty('institucionId', mockPayload.institucionId);
    });
  });

  describe('validarToken', () => {
    it('debería validar y decodificar un token JWT válido', () => {
      const token =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMyJ9.xyz';

      mockNestJwtService.verify.mockReturnValueOnce(mockPayload);

      const resultado = service.validarToken(token);

      expect(resultado).toEqual(mockPayload);
      expect(mockNestJwtService.verify).toHaveBeenCalledWith(token);
    });

    it('debería lanzar error si el token es inválido', () => {
      const token = 'token-invalido';

      mockNestJwtService.verify.mockImplementation(() => {
        throw new Error('invalid token');
      });

      expect(() => service.validarToken(token)).toThrow('invalid token');
    });

    it('debería lanzar error si el token está expirado', () => {
      const token =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE2MzA1NzUwMDB9.xyz';

      mockNestJwtService.verify.mockImplementation(() => {
        throw new Error('jwt expired');
      });

      expect(() => service.validarToken(token)).toThrow('jwt expired');
    });
  });

  describe('decodificarToken', () => {
    it('debería decodificar un token sin validar la firma', () => {
      const token =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMyJ9.xyz';

      mockNestJwtService.decode.mockReturnValueOnce(mockPayload);

      const resultado = service.decodificarToken(token);

      expect(resultado).toEqual(mockPayload);
      expect(mockNestJwtService.decode).toHaveBeenCalledWith(token);
    });

    it('debería decodificar incluso si el token es inválido o expirado', () => {
      const token = 'token-expirado';

      mockNestJwtService.decode.mockReturnValueOnce(mockPayload);

      const resultado = service.decodificarToken(token);

      expect(resultado).toEqual(mockPayload);
    });

    it('debería retornar objeto con información del usuario', () => {
      mockNestJwtService.decode.mockReturnValueOnce(mockPayload);

      const resultado = service.decodificarToken('cualquier-token');

      expect(resultado).toHaveProperty('sub');
      expect(resultado).toHaveProperty('email');
      expect(resultado).toHaveProperty('rol');
      expect(resultado).toHaveProperty('institucionId');
    });
  });
});
