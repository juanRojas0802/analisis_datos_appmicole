import { Test, TestingModule } from '@nestjs/testing';
import { InstitucionesController } from './instituciones.controller';
import { InstitucionesService } from '../services';
import { TipoInstitucion } from '@/types/enums';

describe('InstitucionesController', () => {
  let controller: InstitucionesController;
  let service: InstitucionesService;

  const mockInstitucionesService = {
    crear: jest.fn(),
    obtenerTodas: jest.fn(),
    obtenerPorId: jest.fn(),
    actualizar: jest.fn(),
    eliminar: jest.fn(),
  };

  const mockInstitucion = {
    id: 'inst-123',
    nombre: 'Colegio San José',
    codigoDane: '108001000001',
    tipo: TipoInstitucion.PUBLICA,
    direccion: 'Carrera 123 # 456',
    telefono: '3012345678',
    activa: true,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InstitucionesController],
      providers: [
        {
          provide: InstitucionesService,
          useValue: mockInstitucionesService,
        },
      ],
    }).compile();

    controller = module.get<InstitucionesController>(InstitucionesController);
    service = module.get<InstitucionesService>(InstitucionesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('crear', () => {
    it('debería crear una institución', async () => {
      const createDto = {
        nombre: 'Colegio San José',
        codigoDane: '108001000001',
        tipo: TipoInstitucion.PUBLICA,
        direccion: 'Carrera 123 # 456',
        telefono: '3012345678',
      };

      mockInstitucionesService.crear.mockResolvedValueOnce(mockInstitucion);

      const resultado = await controller.crear(createDto);

      expect(resultado).toEqual(mockInstitucion);
      expect(mockInstitucionesService.crear).toHaveBeenCalledWith(createDto);
    });
  });

  describe('obtenerTodas', () => {
    it('debería obtener todas las instituciones', async () => {
      const instituciones = [mockInstitucion];

      mockInstitucionesService.obtenerTodas.mockResolvedValueOnce(
        instituciones,
      );

      const resultado = await controller.obtenerTodas();

      expect(resultado).toEqual(instituciones);
      expect(mockInstitucionesService.obtenerTodas).toHaveBeenCalled();
    });

    it('debería retornar array vacío si no hay instituciones', async () => {
      mockInstitucionesService.obtenerTodas.mockResolvedValueOnce([]);

      const resultado = await controller.obtenerTodas();

      expect(resultado).toEqual([]);
    });
  });

  describe('obtenerPorId', () => {
    it('debería obtener una institución por ID', async () => {
      mockInstitucionesService.obtenerPorId.mockResolvedValueOnce(
        mockInstitucion,
      );

      const resultado = await controller.obtenerPorId('inst-123');

      expect(resultado).toEqual(mockInstitucion);
      expect(mockInstitucionesService.obtenerPorId).toHaveBeenCalledWith(
        'inst-123',
      );
    });
  });

  describe('actualizar', () => {
    it('debería actualizar una institución', async () => {
      const updateDto = { nombre: 'Colegio San José Actualizado' };
      const institucionActualizada = {
        ...mockInstitucion,
        nombre: 'Colegio San José Actualizado',
      };

      mockInstitucionesService.actualizar.mockResolvedValueOnce(
        institucionActualizada,
      );

      const resultado = await controller.actualizar('inst-123', updateDto);

      expect(resultado).toEqual(institucionActualizada);
      expect(mockInstitucionesService.actualizar).toHaveBeenCalledWith(
        'inst-123',
        updateDto,
      );
    });
  });

  describe('eliminar', () => {
    it('debería eliminar una institución', async () => {
      mockInstitucionesService.eliminar.mockResolvedValueOnce(undefined);

      const resultado = await controller.eliminar('inst-123');

      expect(resultado).toEqual({ mensaje: 'Institución eliminada correctamente' });
      expect(mockInstitucionesService.eliminar).toHaveBeenCalledWith('inst-123');
    });
  });
});
