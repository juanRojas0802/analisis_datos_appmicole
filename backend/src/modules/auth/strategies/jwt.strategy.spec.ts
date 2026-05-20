import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;

  beforeEach(async () => {
    const mockConfigService = {
      get: jest.fn().mockReturnValue('test-jwt-secret'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    strategy = module.get<JwtStrategy>(JwtStrategy);
  });

  it('se instancia correctamente', () => {
    expect(strategy).toBeDefined();
  });

  it('validate retorna el objeto de usuario a partir del payload JWT', () => {
    const payload = {
      sub: 'user-123',
      email: 'test@test.com',
      rol: 'DOCENTE' as any,
      institucionId: 'inst-123',
    };

    const result = strategy.validate(payload);

    expect(result).toEqual({
      id: 'user-123',
      email: 'test@test.com',
      rol: 'DOCENTE',
      institucionId: 'inst-123',
    });
  });
});
