import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  const mockReflector = {
    get: jest.fn(),
  };

  const mockExecutionContext = {
    switchToHttp: jest.fn().mockReturnValue({
      getRequest: jest.fn(),
    }),
    getHandler: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesGuard,
        {
          provide: Reflector,
          useValue: mockReflector,
        },
      ],
    }).compile();

    guard = module.get<RolesGuard>(RolesGuard);
    reflector = module.get<Reflector>(Reflector);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('canActivate', () => {
    it('debería permitir acceso si no hay roles requeridos', () => {
      mockReflector.get.mockReturnValueOnce(null);

      const contexto = mockExecutionContext as unknown as ExecutionContext;
      const resultado = guard.canActivate(contexto);

      expect(resultado).toBe(true);
    });

    it('debería permitir acceso si roles requeridos está vacío', () => {
      mockReflector.get.mockReturnValueOnce([]);

      const contexto = mockExecutionContext as unknown as ExecutionContext;
      const resultado = guard.canActivate(contexto);

      expect(resultado).toBe(true);
    });

    it('debería permitir acceso si usuario tiene el rol requerido', () => {
      const user = {
        id: 'user-123',
        rol: 'ADMINISTRADOR',
        email: 'admin@test.edu.co',
      };

      mockReflector.get.mockReturnValueOnce(['ADMINISTRADOR']);

      const request = { user };
      mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
        request,
      );

      const contexto = mockExecutionContext as unknown as ExecutionContext;
      const resultado = guard.canActivate(contexto);

      expect(resultado).toBe(true);
    });

    it('debería permitir acceso si usuario tiene uno de los roles requeridos', () => {
      const user = {
        id: 'user-123',
        rol: 'DOCENTE',
        email: 'docente@test.edu.co',
      };

      mockReflector.get.mockReturnValueOnce([
        'ADMINISTRADOR',
        'DOCENTE',
        'PSICOORIENTADOR',
      ]);

      const request = { user };
      mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
        request,
      );

      const contexto = mockExecutionContext as unknown as ExecutionContext;
      const resultado = guard.canActivate(contexto);

      expect(resultado).toBe(true);
    });

    it('debería lanzar ForbiddenException si usuario no tiene el rol requerido', () => {
      const user = {
        id: 'user-123',
        rol: 'DOCENTE',
        email: 'docente@test.edu.co',
      };

      mockReflector.get.mockReturnValueOnce(['ADMINISTRADOR']);

      const request = { user };
      mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
        request,
      );

      const contexto = mockExecutionContext as unknown as ExecutionContext;

      expect(() => guard.canActivate(contexto)).toThrow(ForbiddenException);
    });

    it('debería lanzar ForbiddenException si usuario no está autenticado', () => {
      mockReflector.get.mockReturnValueOnce(['ADMINISTRADOR']);

      const request = { user: null };
      mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
        request,
      );

      const contexto = mockExecutionContext as unknown as ExecutionContext;

      expect(() => guard.canActivate(contexto)).toThrow(ForbiddenException);
    });

    it('debería lanzar ForbiddenException si usuario no tiene propiedad rol', () => {
      const user = {
        id: 'user-123',
        email: 'usuario@test.edu.co',
      };

      mockReflector.get.mockReturnValueOnce(['ADMINISTRADOR']);

      const request = { user };
      mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
        request,
      );

      const contexto = mockExecutionContext as unknown as ExecutionContext;

      expect(() => guard.canActivate(contexto)).toThrow(ForbiddenException);
    });

    it('debería incluir los roles requeridos en el mensaje de error', () => {
      const user = {
        id: 'user-123',
        rol: 'DOCENTE',
        email: 'docente@test.edu.co',
      };

      const rolesRequeridos = ['ADMINISTRADOR', 'PSICOORIENTADOR'];
      mockReflector.get.mockReturnValueOnce(rolesRequeridos);

      const request = { user };
      mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
        request,
      );

      const contexto = mockExecutionContext as unknown as ExecutionContext;

      expect(() => guard.canActivate(contexto)).toThrow(
        'Se requiere uno de estos roles: ADMINISTRADOR, PSICOORIENTADOR',
      );
    });

    it('debería validar múltiples roles correctamente', () => {
      const testCases = [
        { rol: 'ADMINISTRADOR', permitido: true },
        { rol: 'DOCENTE', permitido: true },
        { rol: 'PSICOORIENTADOR', permitido: true },
        { rol: 'OTRO', permitido: false },
      ];

      const rolesRequeridos = ['ADMINISTRADOR', 'DOCENTE', 'PSICOORIENTADOR'];

      testCases.forEach(({ rol, permitido }) => {
        jest.clearAllMocks();

        const user = {
          id: 'user-123',
          rol,
          email: 'test@test.edu.co',
        };

        mockReflector.get.mockReturnValueOnce(rolesRequeridos);

        const request = { user };
        mockExecutionContext.switchToHttp().getRequest.mockReturnValueOnce(
          request,
        );

        const contexto = mockExecutionContext as unknown as ExecutionContext;

        if (permitido) {
          expect(guard.canActivate(contexto)).toBe(true);
        } else {
          expect(() => guard.canActivate(contexto)).toThrow(ForbiddenException);
        }
      });
    });
  });
});
