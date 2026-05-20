import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JwtAuthGuard],
    }).compile();

    guard = module.get<JwtAuthGuard>(JwtAuthGuard);
  });

  describe('handleRequest', () => {
    it('debería retornar el usuario si no hay error y el usuario existe', () => {
      const user = {
        id: 'user-123',
        email: 'juan@institucion.edu.co',
        rol: 'DOCENTE',
        institucionId: 'inst-456',
      };

      const resultado = guard.handleRequest(null, user, null);

      expect(resultado).toEqual(user);
    });

    it('debería lanzar UnauthorizedException si user es null', () => {
      expect(() => guard.handleRequest(null, null, null)).toThrow(
        UnauthorizedException,
      );
    });

    it('debería lanzar UnauthorizedException si user es undefined', () => {
      expect(() => guard.handleRequest(null, undefined, null)).toThrow(
        UnauthorizedException,
      );
    });

    it('debería lanzar el error si existe', () => {
      const error = new UnauthorizedException('Token inválido');

      expect(() => guard.handleRequest(error, null, null)).toThrow(error);
    });

    it('debería lanzar error personalizado si no hay token', () => {
      expect(() => guard.handleRequest(null, null, null)).toThrow(
        'Token inválido o expirado',
      );
    });

    it('debería mantener la información del usuario intacta', () => {
      const user = {
        id: 'user-abc',
        email: 'usuario@test.edu.co',
        rol: 'PSICOORIENTADOR',
        institucionId: 'inst-xyz',
      };

      const resultado = guard.handleRequest(null, user, null);

      expect(resultado.id).toBe(user.id);
      expect(resultado.email).toBe(user.email);
      expect(resultado.rol).toBe(user.rol);
      expect(resultado.institucionId).toBe(user.institucionId);
    });
  });
  describe('canActivate', () => {
    it('debería delegar a super.canActivate con el contexto', () => {
      // Mockear el canActivate del padre para evitar invocar Passport
      const parentSpy = jest
        .spyOn(AuthGuard('jwt').prototype, 'canActivate')
        .mockReturnValue(true);

      const mockContext = {
        switchToHttp: jest.fn().mockReturnValue({
          getRequest: jest.fn().mockReturnValue({
            headers: { authorization: 'Bearer fake-token' },
          }),
        }),
        getType: jest.fn().mockReturnValue('http'),
        getClass: jest.fn(),
        getHandler: jest.fn(),
        getArgs: jest.fn(),
        getArgByIndex: jest.fn(),
        switchToRpc: jest.fn(),
        switchToWs: jest.fn(),
      } as unknown as ExecutionContext;

      const result = guard.canActivate(mockContext);

      expect(result).toBe(true);
      expect(parentSpy).toHaveBeenCalledWith(mockContext);

      parentSpy.mockRestore();
    });
  });
});
