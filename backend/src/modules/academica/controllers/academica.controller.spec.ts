import { Test, TestingModule } from '@nestjs/testing';
import { AcademicaController } from './academica.controller';
import { AcademicaService } from '../services';
import { TipoInstitucion } from '@/types/enums';

describe('AcademicaController', () => {
  let controller: AcademicaController;
  let service: AcademicaService;

  const mockService = {
    crearGrado: jest.fn(),
    obtenerGrados: jest.fn(),
    obtenerGradoPorId: jest.fn(),
    crearCurso: jest.fn(),
    obtenerCursos: jest.fn(),
    obtenerCursosPorGrado: jest.fn(),
    obtenerCursoPorId: jest.fn(),
    actualizarCurso: jest.fn(),
    crearAnioLectivo: jest.fn(),
    obtenerAniosLectivos: jest.fn(),
    obtenerAnioLectivoActivo: jest.fn(),
    obtenerAnioLectivoPorId: jest.fn(),
    actualizarAnioLectivo: jest.fn(),
  };

  const mockGrado = { id: 'grado-1', numero: 6, nombreGrado: '6°' };
  const mockCurso = { id: 'curso-1', nombre: '6° A', grado: mockGrado };
  const mockAnio = { id: 'anio-1', ano: 2024 };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AcademicaController],
      providers: [
        { provide: AcademicaService, useValue: mockService },
      ],
    }).compile();

    controller = module.get<AcademicaController>(AcademicaController);
    service = module.get<AcademicaService>(AcademicaService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('crearGrado', () => {
    it('debería llamar al servicio para crear grado', async () => {
      const dto = { numero: 6, nombreGrado: '6°' };
      mockService.crearGrado.mockResolvedValueOnce(mockGrado);

      const resultado = await controller.crearGrado(dto, { user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual(mockGrado);
      expect(mockService.crearGrado).toHaveBeenCalledWith(dto, 'inst-123');
    });
  });

  describe('obtenerGrados', () => {
    it('debería retornar lista de grados', async () => {
      mockService.obtenerGrados.mockResolvedValueOnce([mockGrado]);
      const resultado = await controller.obtenerGrados({ user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual([mockGrado]);
    });
  });

  describe('obtenerGradoPorId', () => {
    it('debería retornar grado por id', async () => {
      mockService.obtenerGradoPorId.mockResolvedValueOnce(mockGrado);
      const resultado = await controller.obtenerGradoPorId('grado-1');
      expect(resultado).toEqual(mockGrado);
    });
  });

  describe('crearCurso', () => {
    it('debería crear curso', async () => {
      const dto = { nombre: '6° A', gradoId: 'grado-1' };
      mockService.crearCurso.mockResolvedValueOnce(mockCurso);
      const resultado = await controller.crearCurso(dto, { user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual(mockCurso);
      expect(mockService.crearCurso).toHaveBeenCalledWith(dto, 'inst-123');
    });
  });

  describe('obtenerCursos', () => {
    it('debería retornar cursos', async () => {
      mockService.obtenerCursos.mockResolvedValueOnce([mockCurso]);
      const resultado = await controller.obtenerCursos({ user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual([mockCurso]);
    });
  });


  describe('obtenerCursoPorId', () => {
    it('debería retornar curso por id', async () => {
      mockService.obtenerCursoPorId.mockResolvedValueOnce(mockCurso);
      const resultado = await controller.obtenerCursoPorId('curso-1');
      expect(resultado).toEqual(mockCurso);
    });
  });

  describe('actualizarCurso', () => {
    it('debería actualizar curso', async () => {
      mockService.actualizarCurso.mockResolvedValueOnce({ ...mockCurso, nombre: '6° B' });
      const resultado = await controller.actualizarCurso('curso-1', { nombre: '6° B' } as any);
      expect(resultado.nombre).toBe('6° B');
    });
  });

  describe('crearAnioLectivo', () => {
    it('debería crear año lectivo', async () => {
      const dto = { ano: 2025, fechaInicio: '2025-01-01', fechaFin: '2025-12-31' };
      mockService.crearAnioLectivo.mockResolvedValueOnce(mockAnio);
      const resultado = await controller.crearAnioLectivo(dto, { user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual(mockAnio);
      expect(mockService.crearAnioLectivo).toHaveBeenCalledWith(dto, 'inst-123');
    });
  });

  describe('obtenerAniosLectivos', () => {
    it('debería retornar años lectivos', async () => {
      mockService.obtenerAniosLectivos.mockResolvedValueOnce([mockAnio]);
      const resultado = await controller.obtenerAniosLectivos({ user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual([mockAnio]);
    });
  });

  describe('obtenerAnioLectivoActivo', () => {
    it('debería retornar año activo', async () => {
      mockService.obtenerAnioLectivoActivo.mockResolvedValueOnce(mockAnio);
      const resultado = await controller.obtenerAnioLectivoActivo({ user: { institucionId: 'inst-123' } } as any);
      expect(resultado).toEqual(mockAnio);
    });
  });

  describe('obtenerAnioLectivoPorId', () => {
    it('debería retornar año por id', async () => {
      mockService.obtenerAnioLectivoPorId.mockResolvedValueOnce(mockAnio);
      const resultado = await controller.obtenerAnioLectivoPorId('anio-1');
      expect(resultado).toEqual(mockAnio);
    });
  });

  describe('actualizarAnioLectivo', () => {
    it('debería actualizar año lectivo', async () => {
      mockService.actualizarAnioLectivo.mockResolvedValueOnce({ ...mockAnio, ano: 2026 });
      const resultado = await controller.actualizarAnioLectivo('anio-1', { ano: 2026 } as any);
      expect(resultado.ano).toBe(2026);
    });
  });
});
