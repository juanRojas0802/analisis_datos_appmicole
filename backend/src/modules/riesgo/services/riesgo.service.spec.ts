/**
 * PRUEBAS DE CAJA BLANCA - RiesgoService
 *
 * Técnica: Cobertura de ramas (Branch Coverage) + Cobertura de caminos (Path Coverage)
 *
 * Qué probamos con caja blanca:
 *  - Cada rama if/else del código fuente
 *  - Todas las condiciones de validación interna
 *  - Flujo completo de cada método (camino feliz + caminos de error)
 *  - Interacción con dependencias (Prisma mocks)
 *
 * Para que un test sea "caja blanca" se debe:
 *  1. Conocer el código fuente del método
 *  2. Identificar cada rama (if, else, throw)
 *  3. Escribir un test para cada rama
 */
import { Test, TestingModule } from '@nestjs/testing';
import { RiesgoService } from './riesgo.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';

describe('RiesgoService - CAJA BLANCA', () => {
  let service: RiesgoService;

  // =====================================================
  // MOCK DE PRISMA - simula la base de datos en memoria
  // =====================================================
  const mockPrisma = {
    componenteRiesgo: {
      findFirst: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    variableRiesgo: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    valorVariableEstudiante: {
      findUnique: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    estudiante: {
      findUnique: jest.fn(),
    },
    anioLectivo: {
      findUnique: jest.fn(),
    },
  };

  // Datos de prueba reutilizables
  const INST_ID = 'inst-001';
  const COMP_ID = 'comp-001';
  const VAR_ID  = 'var-001';

  const mockComponente = {
    id: COMP_ID,
    nombre: 'Académico',
    descripcion: 'Desempeño académico',
    institucionId: INST_ID,
    variables: [],
  };

  const mockVariable = {
    id: VAR_ID,
    nombre: 'Promedio de notas',
    descripcion: 'Promedio general de calificaciones',
    peso: 1.5,
    componenteId: COMP_ID,
    institucionId: INST_ID,
    activa: true,
    componente: mockComponente,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RiesgoService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<RiesgoService>(RiesgoService);
  });

  afterEach(() => jest.clearAllMocks());

  // ================================================
  // BLOQUE 1: crearComponente
  // Ramas identificadas en el código fuente:
  //   1. componenteExistente !== null  → throw ConflictException
  //   2. componenteExistente === null  → crear y retornar
  // ================================================
  describe('crearComponente', () => {
    const dto = { nombre: 'Académico', descripcion: 'Desempeño académico' };

    // ── RAMA 1: Componente ya existe ─────────────────────────────
    it('[RAMA 1] lanza ConflictException cuando el componente ya existe en la institución', async () => {
      mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(mockComponente);

      await expect(service.crearComponente(dto, INST_ID))
        .rejects.toThrow(ConflictException);

      // Verificar que se consultó la BD con los parámetros correctos
      expect(mockPrisma.componenteRiesgo.findFirst).toHaveBeenCalledWith({
        where: { nombre: dto.nombre, institucionId: INST_ID },
      });

      // Verificar que NO se llamó a create
      expect(mockPrisma.componenteRiesgo.create).not.toHaveBeenCalled();
    });

    // ── RAMA 2: Componente nuevo → camino feliz ──────────────────
    it('[RAMA 2] crea el componente exitosamente cuando no existe', async () => {
      mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(null);
      mockPrisma.componenteRiesgo.create.mockResolvedValueOnce(mockComponente);

      const resultado = await service.crearComponente(dto, INST_ID);

      expect(resultado).toEqual(mockComponente);
      expect(mockPrisma.componenteRiesgo.create).toHaveBeenCalledWith({
        data: {
          nombre: dto.nombre,
          descripcion: dto.descripcion,
          institucionId: INST_ID,
        },
      });
    });
  });

  // ================================================
  // BLOQUE 2: obtenerComponentes
  // Ramas: no hay ramas condicionales → 1 camino
  // ================================================
  describe('obtenerComponentes', () => {
    it('retorna todos los componentes de la institución con sus variables', async () => {
      mockPrisma.componenteRiesgo.findMany.mockResolvedValueOnce([mockComponente]);

      const resultado = await service.obtenerComponentes(INST_ID);

      expect(resultado).toEqual([mockComponente]);
      expect(mockPrisma.componenteRiesgo.findMany).toHaveBeenCalledWith({
        where: { institucionId: INST_ID },
        include: { variables: true },
        orderBy: { nombre: 'asc' },
      });
    });

    it('retorna arreglo vacío cuando no hay componentes', async () => {
      mockPrisma.componenteRiesgo.findMany.mockResolvedValueOnce([]);

      const resultado = await service.obtenerComponentes(INST_ID);

      expect(resultado).toEqual([]);
    });
  });

  // ================================================
  // BLOQUE 3: obtenerComponentePorId
  // Ramas identificadas:
  //   1. componente === null  → throw NotFoundException
  //   2. componente !== null  → retornar componente
  // ================================================
  describe('obtenerComponentePorId', () => {
    // ── RAMA 1: Componente no existe ─────────────────────────────
    it('[RAMA 1] lanza NotFoundException cuando el componente no existe', async () => {
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(null);

      await expect(service.obtenerComponentePorId('id-inexistente'))
        .rejects.toThrow(NotFoundException);
    });

    // ── RAMA 2: Componente encontrado ────────────────────────────
    it('[RAMA 2] retorna el componente cuando existe', async () => {
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(mockComponente);

      const resultado = await service.obtenerComponentePorId(COMP_ID);

      expect(resultado).toEqual(mockComponente);
      expect(mockPrisma.componenteRiesgo.findUnique).toHaveBeenCalledWith({
        where: { id: COMP_ID },
        include: { variables: true },
      });
    });
  });

  // ================================================
  // BLOQUE 4: crearVariable
  // Ramas identificadas en el código fuente:
  //   1. componente === null              → throw NotFoundException
  //   2. componente.institucionId !== id  → throw NotFoundException (mismo throw)
  //   3. variableExistente !== null       → throw ConflictException
  //   4. dto.peso definido               → usar dto.peso
  //   5. dto.peso undefined              → usar valor por defecto 1.0
  // ================================================
  describe('crearVariable', () => {
    // ── RAMA 1: Componente no existe ─────────────────────────────
    it('[RAMA 1] lanza NotFoundException cuando el componente no existe', async () => {
      const dto = { nombre: 'Variable X', descripcion: 'Desc', peso: 1.0, componenteId: 'comp-x' };
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(null);

      await expect(service.crearVariable(dto, INST_ID))
        .rejects.toThrow(NotFoundException);

      expect(mockPrisma.variableRiesgo.create).not.toHaveBeenCalled();
    });

    // ── RAMA 2: Componente pertenece a otra institución ──────────
    it('[RAMA 2] lanza NotFoundException cuando el componente pertenece a otra institución', async () => {
      const dto = { nombre: 'Variable X', descripcion: 'Desc', peso: 1.0, componenteId: COMP_ID };
      const componenteDeOtraInst = { ...mockComponente, institucionId: 'otra-inst' };
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(componenteDeOtraInst);

      await expect(service.crearVariable(dto, INST_ID))
        .rejects.toThrow(NotFoundException);
    });

    // ── RAMA 3: Variable ya existe ───────────────────────────────
    it('[RAMA 3] lanza ConflictException cuando la variable ya existe en la institución', async () => {
      const dto = { nombre: 'Promedio de notas', descripcion: 'Desc', peso: 1.0, componenteId: COMP_ID };
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(mockComponente);
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce(mockVariable);

      await expect(service.crearVariable(dto, INST_ID))
        .rejects.toThrow(ConflictException);

      expect(mockPrisma.variableRiesgo.create).not.toHaveBeenCalled();
    });

    // ── RAMA 4: Peso definido en el DTO ─────────────────────────
    it('[RAMA 4] usa el peso especificado en el DTO cuando se proporciona', async () => {
      const dto = { nombre: 'Nueva Variable', descripcion: 'Desc', peso: 2.5, componenteId: COMP_ID };
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(mockComponente);
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce(null);
      mockPrisma.variableRiesgo.create.mockResolvedValueOnce({ ...mockVariable, peso: 2.5 });

      const resultado = await service.crearVariable(dto, INST_ID);

      expect(mockPrisma.variableRiesgo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ peso: 2.5 }),
        }),
      );
      expect(resultado.peso).toBe(2.5);
    });

    // ── RAMA 5: Peso no definido → valor por defecto 1.0 ────────
    it('[RAMA 5] usa peso por defecto 1.0 cuando no se especifica en el DTO', async () => {
      const dto = { nombre: 'Nueva Variable', descripcion: 'Desc', componenteId: COMP_ID };
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(mockComponente);
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce(null);
      mockPrisma.variableRiesgo.create.mockResolvedValueOnce({ ...mockVariable, peso: 1.0 });

      await service.crearVariable(dto as any, INST_ID);

      expect(mockPrisma.variableRiesgo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ peso: 1.0 }),
        }),
      );
    });

    // ── CAMINO FELIZ COMPLETO ────────────────────────────────────
    it('[CAMINO FELIZ] crea la variable correctamente con todos los datos válidos', async () => {
      const dto = { nombre: 'Nueva Variable', descripcion: 'Desc', peso: 1.5, componenteId: COMP_ID };
      mockPrisma.componenteRiesgo.findUnique.mockResolvedValueOnce(mockComponente);
      mockPrisma.variableRiesgo.findFirst.mockResolvedValueOnce(null);
      mockPrisma.variableRiesgo.create.mockResolvedValueOnce(mockVariable);

      const resultado = await service.crearVariable(dto, INST_ID);

      expect(resultado).toEqual(mockVariable);
      expect(mockPrisma.variableRiesgo.create).toHaveBeenCalledWith({
        data: {
          nombre: dto.nombre,
          descripcion: dto.descripcion,
          peso: dto.peso,
          componenteId: COMP_ID,
          institucionId: INST_ID,
          activa: true,
        },
        include: { componente: true },
      });
    });
  });

  // ================================================
  // BLOQUE 5: obtenerVariables
  // Ramas: sin condicionales → 1 camino
  // ================================================
  describe('obtenerVariables', () => {
    it('retorna todas las variables activas de la institución', async () => {
      mockPrisma.variableRiesgo.findMany.mockResolvedValueOnce([mockVariable]);

      const resultado = await service.obtenerVariables(INST_ID);

      expect(resultado).toEqual([mockVariable]);
      expect(mockPrisma.variableRiesgo.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { institucionId: INST_ID } }),
      );
    });
  });

  // ================================================
  // BLOQUE 6: obtenerVariablesPorComponente
  // ================================================
  describe('obtenerVariablesPorComponente', () => {
    it('retorna variables activas de un componente', async () => {
      mockPrisma.variableRiesgo.findMany.mockResolvedValueOnce([mockVariable]);

      const result = await service.obtenerVariablesPorComponente(COMP_ID);

      expect(result).toEqual([mockVariable]);
      expect(mockPrisma.variableRiesgo.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: expect.objectContaining({ componenteId: COMP_ID }) }),
      );
    });
  });

  // ================================================
  // BLOQUE 7: obtenerVariablePorId
  // Ramas: variable no encontrada → NotFoundException
  //        variable encontrada → retornar
  // ================================================
  describe('obtenerVariablePorId', () => {
    it('[RAMA] lanza NotFoundException si la variable no existe', async () => {
      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(null);

      await expect(service.obtenerVariablePorId('id-x')).rejects.toThrow(NotFoundException);
    });

    it('[CAMINO FELIZ] retorna la variable encontrada', async () => {
      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(mockVariable);

      const result = await service.obtenerVariablePorId(VAR_ID);

      expect(result).toEqual(mockVariable);
    });
  });

  // ================================================
  // BLOQUE 8: registrarValorVariable
  // Ramas:
  //   1. variable no existe → NotFoundException
  //   2. estudiante no existe → NotFoundException
  //   3. anioLectivo no existe → NotFoundException
  //   4. valorExistente existe → update
  //   5. valorExistente no existe → create
  // ================================================
  describe('registrarValorVariable', () => {
    const dto: any = { variableId: VAR_ID, estudianteId: 'est-1', anioLectivoId: 'anio-1', valor: 75 };

    it('[RAMA 1] lanza NotFoundException si la variable no existe', async () => {
      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(null);

      await expect(service.registrarValorVariable(dto, 'user-1')).rejects.toThrow(NotFoundException);
    });

    it('[RAMA 2] lanza NotFoundException si el estudiante no existe', async () => {
      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(mockVariable);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce(null);

      await expect(service.registrarValorVariable(dto, 'user-1')).rejects.toThrow(NotFoundException);
    });

    it('[RAMA 3] lanza NotFoundException si el año lectivo no existe', async () => {
      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(mockVariable);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrisma.anioLectivo.findUnique.mockResolvedValueOnce(null);

      await expect(service.registrarValorVariable(dto, 'user-1')).rejects.toThrow(NotFoundException);
    });

    it('[RAMA 4] actualiza el valor si ya existe', async () => {
      const valorExistente = { id: 'val-1', valor: 60 };
      const actualizado = { ...valorExistente, valor: 75 };

      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(mockVariable);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrisma.anioLectivo.findUnique.mockResolvedValueOnce({ id: 'anio-1' });
      mockPrisma.valorVariableEstudiante.findUnique.mockResolvedValueOnce(valorExistente);
      mockPrisma.valorVariableEstudiante.update.mockResolvedValueOnce(actualizado);

      const result = await service.registrarValorVariable(dto, 'user-1');

      expect(result.valor).toBe(75);
      expect(mockPrisma.valorVariableEstudiante.update).toHaveBeenCalled();
      expect(mockPrisma.valorVariableEstudiante.create).not.toHaveBeenCalled();
    });

    it('[RAMA 5] crea el valor si no existe previamente', async () => {
      const nuevo = { id: 'val-new', valor: 75 };

      mockPrisma.variableRiesgo.findUnique.mockResolvedValueOnce(mockVariable);
      mockPrisma.estudiante.findUnique.mockResolvedValueOnce({ id: 'est-1' });
      mockPrisma.anioLectivo.findUnique.mockResolvedValueOnce({ id: 'anio-1' });
      mockPrisma.valorVariableEstudiante.findUnique.mockResolvedValueOnce(null);
      mockPrisma.valorVariableEstudiante.create.mockResolvedValueOnce(nuevo);

      const result = await service.registrarValorVariable(dto, 'user-1');

      expect(result.valor).toBe(75);
      expect(mockPrisma.valorVariableEstudiante.create).toHaveBeenCalled();
      expect(mockPrisma.valorVariableEstudiante.update).not.toHaveBeenCalled();
    });
  });

  // ================================================
  // BLOQUE 9: obtenerValoresEstudiante
  // ================================================
  describe('obtenerValoresEstudiante', () => {
    it('retorna los valores registrados de un estudiante en un año lectivo', async () => {
      mockPrisma.valorVariableEstudiante.findMany.mockResolvedValueOnce([{ id: 'val-1', valor: 80 }]);

      const result = await service.obtenerValoresEstudiante('est-1', 'anio-1');

      expect(result).toHaveLength(1);
      expect(mockPrisma.valorVariableEstudiante.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { estudianteId: 'est-1', anioLectivoId: 'anio-1' } }),
      );
    });
  });

  // ================================================
  // BLOQUE 10: calcularRiesgoEstudiante
  // Ramas de nivel:
  //   puntaje < 40  → BAJO
  //   40 <= p < 60  → MEDIO
  //   60 <= p < 75  → ALTO
  //   p >= 75       → CRITICO
  //   sin valores   → BAJO (puntaje = 0)
  // ================================================
  describe('calcularRiesgoEstudiante', () => {
    const buildValores = (valor: number) => [
      {
        valor,
        variable: { peso: 1.0, componente: { id: COMP_ID } },
      },
    ];

    it('[RAMA] retorna BAJO cuando no hay valores (puntaje = 0)', async () => {
      mockPrisma.valorVariableEstudiante.findMany.mockResolvedValueOnce([]);

      const result = await service.calcularRiesgoEstudiante('est-1', 'anio-1');

      expect(result.nivelRiesgo).toBe('BAJO');
      expect(result.puntaje).toBe(0);
    });

    it('[RAMA] retorna BAJO cuando puntaje < 40', async () => {
      mockPrisma.valorVariableEstudiante.findMany.mockResolvedValueOnce(buildValores(30));

      const result = await service.calcularRiesgoEstudiante('est-1', 'anio-1');

      expect(result.nivelRiesgo).toBe('BAJO');
    });

    it('[RAMA] retorna MEDIO cuando 40 <= puntaje < 60', async () => {
      mockPrisma.valorVariableEstudiante.findMany.mockResolvedValueOnce(buildValores(50));

      const result = await service.calcularRiesgoEstudiante('est-1', 'anio-1');

      expect(result.nivelRiesgo).toBe('MEDIO');
    });

    it('[RAMA] retorna ALTO cuando 60 <= puntaje < 75', async () => {
      mockPrisma.valorVariableEstudiante.findMany.mockResolvedValueOnce(buildValores(65));

      const result = await service.calcularRiesgoEstudiante('est-1', 'anio-1');

      expect(result.nivelRiesgo).toBe('ALTO');
    });

    it('[RAMA] retorna CRITICO cuando puntaje >= 75', async () => {
      mockPrisma.valorVariableEstudiante.findMany.mockResolvedValueOnce(buildValores(80));

      const result = await service.calcularRiesgoEstudiante('est-1', 'anio-1');

      expect(result.nivelRiesgo).toBe('CRITICO');
    });
  });
});
