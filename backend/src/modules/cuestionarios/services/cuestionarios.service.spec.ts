import { Test, TestingModule } from '@nestjs/testing';
import { CuestionariosService } from './cuestionarios.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('CuestionariosService', () => {
  let service: CuestionariosService;

  const mockPrisma = {
    componenteRiesgo: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
    },
    pregunta: {
      count: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
    },
    respuestaCuestionario: {
      upsert: jest.fn(),
      findMany: jest.fn(),
    },
    estudiante: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
    },
    nivelRiesgo: {
      findFirst: jest.fn(),
    },
    variableRiesgo: {
      findFirst: jest.fn(),
    },
    alerta: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  };

  const mockComponente = { id: 'comp-1', nombre: 'Académico', institucionId: 'inst-1' };
  const mockPregunta = {
    id: 'preg-1',
    texto: '¿Reprobó alguna materia?',
    opciones: ['Sí', 'No'],
    opcionesRiesgo: ['Sí'],
    componenteId: 'comp-1',
    institucionId: 'inst-1',
    activa: true,
    orden: 0,
    componente: mockComponente,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CuestionariosService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<CuestionariosService>(CuestionariosService);
  });

  afterEach(() => jest.resetAllMocks());

  // ── crearPregunta ────────────────────────────────────────────────
  describe('crearPregunta', () => {
    const dto: any = {
      texto: '¿Reprobó?',
      opciones: ['Sí', 'No'],
      componenteId: 'comp-1',
    };

    it('[RAMA] lanza NotFoundException si componente no pertenece a la institución', async () => {
      mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(null);

      await expect(service.crearPregunta(dto, 'inst-1')).rejects.toThrow(NotFoundException);
      expect(mockPrisma.pregunta.create).not.toHaveBeenCalled();
    });

    it('[CAMINO FELIZ] crea pregunta con orden por defecto', async () => {
      mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(mockComponente);
      mockPrisma.pregunta.count.mockResolvedValueOnce(3); // orden = 3
      mockPrisma.pregunta.create.mockResolvedValueOnce(mockPregunta);

      const result = await service.crearPregunta(dto, 'inst-1');

      expect(result).toEqual(mockPregunta);
      expect(mockPrisma.pregunta.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ orden: 3 }) }),
      );
    });

    it('[RAMA] usa orden del DTO si se especifica', async () => {
      const dtoConOrden: any = { ...dto, orden: 5 };
      mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(mockComponente);
      mockPrisma.pregunta.count.mockResolvedValueOnce(2);
      mockPrisma.pregunta.create.mockResolvedValueOnce({ ...mockPregunta, orden: 5 });

      const result = await service.crearPregunta(dtoConOrden, 'inst-1');

      expect(mockPrisma.pregunta.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ orden: 5 }) }),
      );
    });
  });

  // ── obtenerPreguntas ─────────────────────────────────────────────
  describe('obtenerPreguntas', () => {
    it('[RAMA] filtra por componenteId cuando se provee', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);

      const result = await service.obtenerPreguntas('inst-1', 'comp-1');

      expect(result).toEqual([mockPregunta]);
      expect(mockPrisma.pregunta.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: expect.objectContaining({ componenteId: 'comp-1' }) }),
      );
    });

    it('[RAMA] no filtra por componenteId cuando no se provee', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);

      await service.obtenerPreguntas('inst-1');

      expect(mockPrisma.pregunta.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: expect.not.objectContaining({ componenteId: expect.anything() }) }),
      );
    });
  });

  // ── obtenerPreguntasPorComponente ────────────────────────────────
  describe('obtenerPreguntasPorComponente', () => {
    it('retorna componentes con sus preguntas activas', async () => {
      const componentesConPreguntas = [{ ...mockComponente, preguntas: [mockPregunta] }];
      mockPrisma.componenteRiesgo.findMany.mockResolvedValueOnce(componentesConPreguntas);

      const result = await service.obtenerPreguntasPorComponente('inst-1');

      expect(result).toEqual(componentesConPreguntas);
    });
  });

  // ── actualizarPregunta ───────────────────────────────────────────
  describe('actualizarPregunta', () => {
    it('[RAMA] lanza NotFoundException si pregunta no existe en la institución', async () => {
      mockPrisma.pregunta.findFirst.mockResolvedValueOnce(null);

      await expect(service.actualizarPregunta('preg-x', {}, 'inst-1')).rejects.toThrow(NotFoundException);
    });

    it('[CAMINO FELIZ] actualiza la pregunta', async () => {
      const actualizada = { ...mockPregunta, texto: 'Nuevo texto' };
      mockPrisma.pregunta.findFirst.mockResolvedValueOnce(mockPregunta);
      mockPrisma.pregunta.update.mockResolvedValueOnce(actualizada);

      const result = await service.actualizarPregunta('preg-1', { texto: 'Nuevo texto' }, 'inst-1');

      expect(result.texto).toBe('Nuevo texto');
    });

    it('[RAMA] actualiza con opcionesRiesgo definido (cubre ternario línea 63)', async () => {
      const dto = { texto: 'Texto', opcionesRiesgo: ['Sí', 'No'] };
      const actualizada = { ...mockPregunta, ...dto };
      mockPrisma.pregunta.findFirst.mockResolvedValueOnce(mockPregunta);
      mockPrisma.pregunta.update.mockResolvedValueOnce(actualizada);

      await service.actualizarPregunta('preg-1', dto, 'inst-1');

      expect(mockPrisma.pregunta.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ opcionesRiesgo: ['Sí', 'No'] }) }),
      );
    });
  });

  // ── eliminarPregunta ─────────────────────────────────────────────
  describe('eliminarPregunta', () => {
    it('[RAMA] lanza NotFoundException si pregunta no existe', async () => {
      mockPrisma.pregunta.findFirst.mockResolvedValueOnce(null);

      await expect(service.eliminarPregunta('preg-x', 'inst-1')).rejects.toThrow(NotFoundException);
    });

    it('[CAMINO FELIZ] desactiva la pregunta', async () => {
      mockPrisma.pregunta.findFirst.mockResolvedValueOnce(mockPregunta);
      mockPrisma.pregunta.update.mockResolvedValueOnce({ ...mockPregunta, activa: false });

      const result = await service.eliminarPregunta('preg-1', 'inst-1');

      expect(mockPrisma.pregunta.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: { activa: false } }),
      );
    });
  });

  // ── registrarRespuestas ──────────────────────────────────────────
  describe('registrarRespuestas', () => {
    const dto: any = {
      estudianteId: 'est-1',
      anioLectivoId: 'anio-1',
      respuestas: [{ preguntaId: 'preg-1', respuesta: 'Sí' }],
    };

    it('[RAMA] lanza BadRequestException si alguna pregunta no es válida', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([]); // 0 encontradas, esperaba 1

      await expect(service.registrarRespuestas(dto, 'user-1')).rejects.toThrow(BadRequestException);
    });

    it('[RAMA] lanza BadRequestException si respuesta no está entre opciones válidas', async () => {
      const preguntaConOpciones = { ...mockPregunta, opciones: ['Sí', 'No'] };
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([preguntaConOpciones]);

      const dtoInvalido: any = {
        estudianteId: 'est-1',
        anioLectivoId: 'anio-1',
        respuestas: [{ preguntaId: 'preg-1', respuesta: 'Tal vez' }], // no es opción válida
      };

      await expect(service.registrarRespuestas(dtoInvalido, 'user-1')).rejects.toThrow(BadRequestException);
    });

    it('[RAMA] registra respuestas correctamente', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });

      // verificarAlertasPorCuestionario: estudiante no encontrado → retorna sin hacer nada
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce(null);

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.respuestaCuestionario.upsert).toHaveBeenCalled();
    });

    it('[RAMA] retorna sin alertas cuando respuestaCuestionario está vacío (cubre línea 220)', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });
      // estudiante existe
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      // pero no hay respuestas guardadas → if (!respuestas.length) return
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([]);

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.nivelRiesgo.findFirst).not.toHaveBeenCalled();
    });

    it('[RAMA] no genera alerta si no hay respuestas de riesgo', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });

      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      // Respuesta "No" no es opción de riesgo
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'No',
          pregunta: {
            opcionesRiesgo: ['Sí'],
            componenteId: 'comp-1',
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ]);
      // nivelAlto truthy, pero riesgo=0 → la condición `datos.riesgo === 0` es true → continue
      mockPrisma.nivelRiesgo.findFirst.mockResolvedValueOnce({ id: 'nivel-alto' });

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });

    it('[RAMA] no genera alerta si nivelAlto no existe', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });

      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'Sí',
          pregunta: {
            opcionesRiesgo: ['Sí'],
            componenteId: 'comp-1',
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ]);
      mockPrisma.nivelRiesgo.findFirst
        .mockResolvedValueOnce(null)  // ALTO/CRITICO no encontrado
        .mockResolvedValueOnce(null); // fallback también null

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });

    it('[RAMA] no duplica alerta si ya existe una activa', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });

      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'Sí',
          pregunta: {
            opcionesRiesgo: ['Sí'],
            componenteId: 'comp-1',
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ]);
      mockPrisma.nivelRiesgo.findFirst.mockResolvedValueOnce({ id: 'nivel-alto' });
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce({ id: 'var-1' });
      mockPrisma.alerta.findFirst.mockResolvedValueOnce({ id: 'alerta-existente' }); // ya existe

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });

    it('[RAMA] no genera alerta si variable del componente no existe', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });

      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'Sí',
          pregunta: {
            opcionesRiesgo: ['Sí'],
            componenteId: 'comp-1',
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ]);
      mockPrisma.nivelRiesgo.findFirst.mockResolvedValueOnce({ id: 'nivel-alto' });
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce(null); // variable no encontrada

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.alerta.create).not.toHaveBeenCalled();
    });

    it('[RAMA] usa fallback nivelRiesgo.findFirst cuando ALTO/CRITICO no existe (líneas 244-245)', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'Sí',
          pregunta: {
            opcionesRiesgo: ['Sí'],
            componenteId: 'comp-1',
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ]);
      // Primera llamada (ALTO/CRITICO) → null; segunda (fallback) → nivel encontrado
      mockPrisma.nivelRiesgo.findFirst
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce({ id: 'nivel-1', nombre: 'BAJO' });
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce({ id: 'var-1' });
      mockPrisma.alerta.findFirst.mockResolvedValueOnce(null);
      mockPrisma.alerta.create.mockResolvedValueOnce({});

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.alerta.create).toHaveBeenCalled();
    });

    it('[RAMA] genera alerta cuando respuestas de riesgo superan umbral', async () => {
      mockPrisma.pregunta.findMany.mockResolvedValueOnce([mockPregunta]);
      mockPrisma.respuestaCuestionario.upsert.mockResolvedValueOnce({ id: 'r-1' });

      // verificarAlertasPorCuestionario
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ institucionId: 'inst-1' });
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([
        {
          preguntaId: 'preg-1',
          respuesta: 'Sí', // es opción de riesgo
          pregunta: {
            opcionesRiesgo: ['Sí'],
            componenteId: 'comp-1',
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ]);
      mockPrisma.nivelRiesgo.findFirst.mockResolvedValueOnce({ id: 'nivel-alto' });
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce({ id: 'var-1' });
      mockPrisma.alerta.findFirst.mockResolvedValueOnce(null); // no existe alerta previa
      mockPrisma.alerta.create.mockResolvedValueOnce({});

      const result = await service.registrarRespuestas(dto, 'user-1');

      expect(result).toEqual({ guardadas: 1 });
      expect(mockPrisma.alerta.create).toHaveBeenCalled();
    });
  });

  // ── obtenerRespuestasEstudiante ──────────────────────────────────
  describe('obtenerRespuestasEstudiante', () => {
    it('retorna respuestas de un estudiante en un año lectivo', async () => {
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([]);

      const result = await service.obtenerRespuestasEstudiante('est-1', 'anio-1');

      expect(result).toEqual([]);
      expect(mockPrisma.respuestaCuestionario.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { estudianteId: 'est-1', anioLectivoId: 'anio-1' } }),
      );
    });
  });

  // ── obtenerAnalisisCurso ─────────────────────────────────────────
  describe('obtenerAnalisisCurso', () => {
    it('[RAMA] retorna análisis con sinCuestionario cuando no hay respuestas', async () => {
      const estudiantes = [{ id: 'est-1', nombre: 'Juan', apellido: 'Pérez', documento: '123' }];
      mockPrisma.estudiante.findMany.mockResolvedValueOnce(estudiantes);
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce([]);

      const result = await service.obtenerAnalisisCurso('curso-1', 'anio-1');

      expect(result.totalEstudiantes).toBe(1);
      expect(result.conCuestionario).toBe(0);
      expect(result.sinCuestionario).toBe(1);
    });

    it('[RAMA] agrupa respuestas por pregunta cuando hay respuestas', async () => {
      const estudiantes = [
        { id: 'est-1', nombre: 'Juan', apellido: 'Pérez', documento: '123' },
        { id: 'est-2', nombre: 'Ana', apellido: 'López', documento: '456' },
      ];
      const respuestas = [
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'Sí',
          pregunta: {
            texto: '¿Reprobó?',
            opciones: ['Sí', 'No'],
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
        {
          estudianteId: 'est-1',
          preguntaId: 'preg-1',
          respuesta: 'No',
          pregunta: {
            texto: '¿Reprobó?',
            opciones: ['Sí', 'No'],
            componente: { id: 'comp-1', nombre: 'Académico' },
          },
        },
      ];
      mockPrisma.estudiante.findMany.mockResolvedValueOnce(estudiantes);
      mockPrisma.respuestaCuestionario.findMany.mockResolvedValueOnce(respuestas);

      const result = await service.obtenerAnalisisCurso('curso-1', 'anio-1');

      expect(result.totalEstudiantes).toBe(2);
      expect(result.conCuestionario).toBe(1);       // solo est-1 respondió
      expect(result.sinCuestionario).toBe(1);       // est-2 no respondió
      expect(result.analisisPorPregunta).toHaveLength(1);
      expect(result.analisisPorPregunta[0].total).toBe(2);
    });
  });
});
