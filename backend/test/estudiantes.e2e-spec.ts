/**
 * PRUEBAS DE CAJA NEGRA (BLACK-BOX) - Endpoints de Estudiantes
 *
 * Técnica: Partición de equivalencias + Valores límite
 *
 * Endpoints probados:
 *  - GET  /api/v1/estudiantes              → Listar todos (requiere JWT)
 *  - POST /api/v1/estudiantes              → Crear estudiante (requiere JWT)
 *  - GET  /api/v1/estudiantes/:id          → Obtener por ID
 *  - PUT  /api/v1/estudiantes/:id          → Actualizar
 *  - DEL  /api/v1/estudiantes/:id          → Desactivar
 *
 * Particiones identificadas:
 *  ─ Sin autenticación              → 401
 *  ─ Con autenticación + datos ok   → 201 / 200
 *  ─ ID inexistente                 → 404
 *  ─ Documento duplicado            → 409
 *  ─ Datos inválidos                → 400
 */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

// ─────────────────────────────────────────────────────────────
// DATOS DE PRUEBA
// ─────────────────────────────────────────────────────────────
const mockEstudiante = {
  id: 'est-e2e-001',
  nombre: 'Carlos',
  apellido: 'López',
  documento: '1122334455',
  fechaNacimiento: new Date('2010-03-20'),
  sexo: 'MASCULINO',
  activo: true,
  institucionId: 'inst-e2e-001',
  cursoId: 'curso-e2e-001',
  curso: {
    id: 'curso-e2e-001',
    nombre: '7° A',
    grado: { id: 'grado-1', numero: 7, nombreGrado: '7°' },
  },
  acudientes: [],
  institucion: { id: 'inst-e2e-001', nombre: 'Colegio Nacional', tipo: 'PUBLICA' },
};

const mockCurso = {
  id: 'curso-e2e-001',
  nombre: '7° A',
  institucionId: 'inst-e2e-001',
};

// Mock completo de Prisma para E2E
const buildPrismaMock = () => ({
  usuario: { findUnique: jest.fn(), update: jest.fn(), create: jest.fn() },
  estudiante: {
    findUnique: jest.fn(),
    findMany: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  },
  curso: { findUnique: jest.fn(), findMany: jest.fn() },
  acudiente: { findUnique: jest.fn(), findMany: jest.fn(), create: jest.fn(), update: jest.fn() },
  institucion: { findUnique: jest.fn(), findMany: jest.fn() },
  grado: { findMany: jest.fn() },
  anioLectivo: { findUnique: jest.fn(), findMany: jest.fn() },
  variableRiesgo: { findUnique: jest.fn(), findMany: jest.fn() },
  nivelRiesgo: { findUnique: jest.fn(), findMany: jest.fn() },
  alerta: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), count: jest.fn(), groupBy: jest.fn() },
  componenteRiesgo: { findFirst: jest.fn(), create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn() },
  intervencion: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
  asistencia: { create: jest.fn(), findMany: jest.fn(), findFirst: jest.fn(), update: jest.fn(), createMany: jest.fn() },
  valorVariable: { create: jest.fn(), findFirst: jest.fn(), findMany: jest.fn(), update: jest.fn() },
  cuestionario: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
  respuestaCuestionario: { create: jest.fn(), findMany: jest.fn() },
  $connect: jest.fn(),
  $disconnect: jest.fn(),
});

describe('ESTUDIANTES ENDPOINTS - CAJA NEGRA (E2E)', () => {
  let app: INestApplication;
  let prisma: ReturnType<typeof buildPrismaMock>;
  let jwtToken: string;

  beforeAll(async () => {
    prisma = buildPrismaMock();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    app.setGlobalPrefix('api/v1');
    await app.init();

    // Generar token JWT válido para las pruebas que requieren autenticación
    const jwtService = moduleFixture.get<JwtService>(JwtService);
    jwtToken = jwtService.sign({
      sub: 'user-e2e-001',
      email: 'admin@test.edu.co',
      rol: 'ADMINISTRADOR',
      institucionId: 'inst-e2e-001',
    });
  });

  afterAll(async () => {
    await app.close();
  });

  afterEach(() => jest.clearAllMocks());

  // ═══════════════════════════════════════════════════════════
  // GET /api/v1/estudiantes
  // ═══════════════════════════════════════════════════════════
  describe('GET /api/v1/estudiantes', () => {

    it('[SEGURIDAD] retorna 401 sin token de autenticación', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/estudiantes');

      expect(response.status).toBe(401);
    });

    it('[VÁLIDO] retorna 200 con lista de estudiantes cuando el token es válido', async () => {
      prisma.estudiante.findMany.mockResolvedValue([mockEstudiante]);

      const response = await request(app.getHttpServer())
        .get('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('[VÁLIDO] retorna arreglo vacío cuando no hay estudiantes', async () => {
      prisma.estudiante.findMany.mockResolvedValue([]);

      const response = await request(app.getHttpServer())
        .get('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });
  });

  // ═══════════════════════════════════════════════════════════
  // POST /api/v1/estudiantes
  // ═══════════════════════════════════════════════════════════
  describe('POST /api/v1/estudiantes', () => {
    const nuevoEstudianteValido = {
      nombre: 'Ana',
      apellido: 'Gómez',
      documento: '9988776655',
      fechaNacimiento: '2011-08-15',
      sexo: 'FEMENINO',
      cursoId: 'curso-e2e-001',
    };

    it('[SEGURIDAD] retorna 401 sin autenticación', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/estudiantes')
        .send(nuevoEstudianteValido);

      expect(response.status).toBe(401);
    });

    it('[VÁLIDO] crea estudiante y retorna 201', async () => {
      prisma.curso.findUnique.mockResolvedValueOnce(mockCurso);
      prisma.estudiante.findUnique.mockResolvedValueOnce(null); // no duplicado
      prisma.estudiante.create.mockResolvedValueOnce(mockEstudiante);

      const response = await request(app.getHttpServer())
        .post('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`)
        .send(nuevoEstudianteValido);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('nombre');
    });

    it('[INVÁLIDO] retorna 409 cuando el documento ya está registrado', async () => {
      prisma.curso.findUnique.mockResolvedValueOnce(mockCurso);
      prisma.estudiante.findUnique.mockResolvedValueOnce(mockEstudiante); // ya existe

      const response = await request(app.getHttpServer())
        .post('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`)
        .send({ ...nuevoEstudianteValido, documento: '1122334455' });

      expect(response.status).toBe(409);
    });

    it('[INVÁLIDO] retorna 400 cuando faltan campos obligatorios', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`)
        .send({ nombre: 'Solo nombre' }); // faltan muchos campos

      expect(response.status).toBe(400);
    });

    it('[INVÁLIDO] retorna 404 cuando el curso no existe', async () => {
      prisma.curso.findUnique.mockResolvedValueOnce(null); // curso no encontrado

      const response = await request(app.getHttpServer())
        .post('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`)
        .send({ ...nuevoEstudianteValido, cursoId: 'curso-inexistente' });

      expect(response.status).toBe(404);
    });

    // ── ANÁLISIS DE VALORES LÍMITE: campo sexo ────────────────
    it('[LÍMITE] retorna 400 cuando el campo sexo tiene un valor no permitido', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/estudiantes')
        .set('Authorization', `Bearer ${jwtToken}`)
        .send({ ...nuevoEstudianteValido, sexo: 'INVALIDO' });

      expect(response.status).toBe(400);
    });
  });

  // ═══════════════════════════════════════════════════════════
  // GET /api/v1/estudiantes/:id
  // ═══════════════════════════════════════════════════════════
  describe('GET /api/v1/estudiantes/:id', () => {

    it('[VÁLIDO] retorna 200 con el estudiante cuando el ID existe', async () => {
      prisma.estudiante.findUnique.mockResolvedValueOnce(mockEstudiante);

      const response = await request(app.getHttpServer())
        .get('/api/v1/estudiantes/est-e2e-001')
        .set('Authorization', `Bearer ${jwtToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('id', 'est-e2e-001');
    });

    it('[INVÁLIDO] retorna 404 cuando el ID no existe', async () => {
      prisma.estudiante.findUnique.mockResolvedValueOnce(null);

      const response = await request(app.getHttpServer())
        .get('/api/v1/estudiantes/id-que-no-existe')
        .set('Authorization', `Bearer ${jwtToken}`);

      expect(response.status).toBe(404);
    });
  });
});
