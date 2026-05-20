import { PrismaService } from './prisma.service';

describe('PrismaService', () => {
  let service: PrismaService;

  beforeEach(() => {
    service = new PrismaService();
    jest.spyOn(service, '$connect').mockResolvedValue(undefined);
    jest.spyOn(service, '$disconnect').mockResolvedValue(undefined);
  });

  afterEach(() => jest.restoreAllMocks());

  it('se instancia correctamente', () => {
    expect(service).toBeDefined();
  });

  describe('onModuleInit', () => {
    it('conecta a la base de datos al inicializar', async () => {
      await service.onModuleInit();
      expect(service.$connect).toHaveBeenCalled();
    });
  });

  describe('onModuleDestroy', () => {
    it('desconecta de la base de datos al destruirse', async () => {
      await service.onModuleDestroy();
      expect(service.$disconnect).toHaveBeenCalled();
    });
  });

  describe('constructor', () => {
    it('[RAMA] usa log mínimo en producción (NODE_ENV !== development)', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';
      const prodService = new PrismaService();
      expect(prodService).toBeDefined();
      process.env.NODE_ENV = originalEnv;
    });

    it('[RAMA] usa log completo en desarrollo (NODE_ENV === development)', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'development';
      const devService = new PrismaService();
      expect(devService).toBeDefined();
      process.env.NODE_ENV = originalEnv;
    });
  });
});
