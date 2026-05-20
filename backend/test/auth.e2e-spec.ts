/**
 * PRUEBAS DE CAJA NEGRA (BLACK-BOX) - Endpoints de Autenticación
 *
 * Técnica: Partición de equivalencias + Análisis de valores límite
 *
 * Qué es caja negra:
 *  - NO se conoce (ni importa) cómo está implementado internamente
 *  - Solo se prueban las ENTRADAS y las SALIDAS del sistema
 *  - Se trata la API como una "caja" opaca
 *
 * Cómo funciona este archivo:
 *  - Se levanta toda la aplicación NestJS en memoria (sin servidor real)
 *  - Se hacen llamadas HTTP reales usando `supertest`
 *  - Prisma es MOCKEADO para no requerir base de datos real
 *  - Se verifican: códigos HTTP, estructura del body, headers
 *
 * Particiones de equivalencia identificadas para /auth/login:
 *  ─ Clase válida:       { email válido, contraseña correcta }        → 200 OK
 *  ─ Clase inválida 1:   { email no registrado }                      → 401 Unauthorized
 *  ─ Clase inválida 2:   { email registrado, contraseña incorrecta }  → 401 Unauthorized
 *  ─ Clase inválida 3:   { usuario desactivado }                      → 401 Unauthorized
 *  ─ Clase inválida 4:   { email con formato inválido }               → 400 Bad Request
 *  ─ Clase inválida 5:   { campos faltantes }                         → 400 Bad Request
 */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/modules/prisma/prisma.service';

// ─────────────────────────────────────────────────────────────
// MOCK DE PRISMA — simula la BD completa para pruebas E2E
// ─────────────────────────────────────────────────────────────
const mockUsuarioActivo = {
  id: 'user-e2e-001',
  nombre: 'Admin',
  apellido: 'Test',
  email: 'admin@test.edu.co',
  password: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvWFm', // "password123"
  activo: true,
  rol: 'ADMINISTRADOR',
  institucionId: 'inst-e2e-001',
  ultimoAcceso: null,
};

const mockUsuarioInactivo = {
  ...mockUsuarioActivo,
  id: 'user-e2e-002',
  email: 'inactivo@test.edu.co',
  activo: false,
};

class PrismaMock {
  usuario = {
    findUnique: jest.fn(),
    findFirst: jest.fn(),
    findMany: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
  institucion = {
    findUnique: jest.fn(),
    findMany: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  };
  estudiante = { findUnique: jest.fn(), findMany: jest.fn(), create: jest.fn(), update: jest.fn() };
  curso = { findUnique: jest.fn(), findMany: jest.fn() };
  grado = { findMany: jest.fn() };
  anioLectivo = { findUnique: jest.fn(), findMany: jest.fn() };
  variableRiesgo = { findUnique: jest.fn(), findMany: jest.fn() };
  nivelRiesgo = { findUnique: jest.fn(), findMany: jest.fn() };
  alerta = { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), count: jest.fn(), groupBy: jest.fn() };
  componenteRiesgo = { findFirst: jest.fn(), create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn() };
  intervencion = { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() };
  acudiente = { findUnique: jest.fn(), findMany: jest.fn(), create: jest.fn(), update: jest.fn() };
  asistencia = { create: jest.fn(), findMany: jest.fn(), findFirst: jest.fn(), update: jest.fn(), createMany: jest.fn() };
  valorVariable = { create: jest.fn(), findFirst: jest.fn(), findMany: jest.fn(), update: jest.fn() };
  cuestionario = { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() };
  respuestaCuestionario = { create: jest.fn(), findMany: jest.fn() };
  $connect = jest.fn();
  $disconnect = jest.fn();
}

describe('AUTH ENDPOINTS - CAJA NEGRA (E2E)', () => {
  let app: INestApplication;
  let prisma: PrismaMock;

  beforeAll(async () => {
    prisma = new PrismaMock();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .compile();

    app = moduleFixture.createNestApplication();

    // Mismo pipeline de validación que en producción
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
      }),
    );
    app.setGlobalPrefix('api/v1');

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  afterEach(() => jest.clearAllMocks());

  // ═══════════════════════════════════════════════════════════
  // ENDPOINT: POST /api/v1/auth/login
  // ═══════════════════════════════════════════════════════════
  describe('POST /api/v1/auth/login', () => {

    // ── CLASE VÁLIDA: Credenciales correctas ─────────────────
    it('[VÁLIDO] retorna 200 con token JWT cuando las credenciales son correctas', async () => {
      // Configurar mock para usuario activo con contraseña válida
      prisma.usuario.findUnique.mockResolvedValue(mockUsuarioActivo);
      prisma.usuario.update.mockResolvedValue(mockUsuarioActivo);

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'admin@test.edu.co', password: 'password123' })
        .expect(201); // NestJS usa 201 por defecto en POST

      // Verificar estructura de la respuesta (caja negra: solo vemos el output)
      expect(response.body).toHaveProperty('access_token');
      expect(response.body).toHaveProperty('token_type', 'Bearer');
      expect(response.body).toHaveProperty('expires_in');
      expect(response.body).toHaveProperty('usuario');
      expect(response.body.usuario).toHaveProperty('email', 'admin@test.edu.co');
      expect(response.body.usuario).not.toHaveProperty('password'); // No exponer contraseña
    });

    // ── CLASE INVÁLIDA 1: Email no registrado ────────────────
    it('[INVÁLIDO] retorna 401 cuando el email no está registrado', async () => {
      prisma.usuario.findUnique.mockResolvedValue(null);

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'noexiste@test.edu.co', password: 'cualquier' });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('message');
    });

    // ── CLASE INVÁLIDA 2: Contraseña incorrecta ──────────────
    it('[INVÁLIDO] retorna 401 cuando la contraseña es incorrecta', async () => {
      prisma.usuario.findUnique.mockResolvedValue(mockUsuarioActivo);

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'admin@test.edu.co', password: 'contrasenaIncorrecta' });

      expect(response.status).toBe(401);
    });

    // ── CLASE INVÁLIDA 3: Usuario desactivado ────────────────
    it('[INVÁLIDO] retorna 401 cuando el usuario está desactivado', async () => {
      prisma.usuario.findUnique.mockResolvedValue(mockUsuarioInactivo);

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'inactivo@test.edu.co', password: 'password123' });

      expect(response.status).toBe(401);
    });

    // ── CLASE INVÁLIDA 4: Formato de email inválido ──────────
    it('[INVÁLIDO] retorna 400 cuando el email tiene formato inválido', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'esto-no-es-un-email', password: 'password123' });

      expect(response.status).toBe(400);
    });

    // ── CLASE INVÁLIDA 5: Campos faltantes ───────────────────
    it('[INVÁLIDO] retorna 400 cuando el email está ausente', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ password: 'password123' }); // Sin email

      expect(response.status).toBe(400);
    });

    it('[INVÁLIDO] retorna 400 cuando la contraseña está ausente', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'admin@test.edu.co' }); // Sin password

      expect(response.status).toBe(400);
    });

    it('[INVÁLIDO] retorna 400 cuando el cuerpo está vacío', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({});

      expect(response.status).toBe(400);
    });

    // ── ANÁLISIS DE VALORES LÍMITE: longitud de contraseña ───
    it('[LÍMITE] rechaza contraseña vacía (string vacío)', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'admin@test.edu.co', password: '' });

      expect(response.status).toBe(400);
    });
  });

  // ═══════════════════════════════════════════════════════════
  // ENDPOINT: POST /api/v1/auth/signup
  // Particiones:
  //  ─ Válida:     datos completos y válidos                  → 201 Created
  //  ─ Inválida 1: email duplicado                           → 409 Conflict
  //  ─ Inválida 2: institución inexistente                   → 409 Conflict
  //  ─ Inválida 3: formato de email inválido                 → 400 Bad Request
  // ═══════════════════════════════════════════════════════════
  describe('POST /api/v1/auth/signup', () => {
    const signupValido = {
      nombre: 'Laura',
      apellido: 'Martínez',
      email: 'laura@colegio.edu.co',
      password: 'SecurePass123',
      institucionId: 'inst-e2e-001',
    };

    const mockInstitucion = { id: 'inst-e2e-001', nombre: 'Colegio Nacional' };
    const mockNuevoUsuario = {
      id: 'user-nuevo-001',
      nombre: 'Laura',
      apellido: 'Martínez',
      email: 'laura@colegio.edu.co',
      password: '$2b$10$hash',
      rol: 'DOCENTE',
      activo: true,
      institucionId: 'inst-e2e-001',
      ultimoAcceso: null,
    };

    // ── CLASE VÁLIDA ─────────────────────────────────────────
    it('[VÁLIDO] registra nuevo usuario y retorna 201 con token', async () => {
      prisma.usuario.findUnique.mockResolvedValueOnce(null); // email libre
      (prisma.institucion as any).findUnique = jest.fn().mockResolvedValueOnce(mockInstitucion);
      prisma.usuario.create.mockResolvedValueOnce(mockNuevoUsuario);

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send(signupValido);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('access_token');
      expect(response.body.usuario.rol).toBe('DOCENTE');
      expect(response.body.usuario).not.toHaveProperty('password');
    });

    // ── CLASE INVÁLIDA 1: Email duplicado ────────────────────
    it('[INVÁLIDO] retorna 409 cuando el email ya está registrado', async () => {
      prisma.usuario.findUnique.mockResolvedValueOnce(mockUsuarioActivo); // ya existe

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send(signupValido);

      expect(response.status).toBe(409);
    });

    // ── CLASE INVÁLIDA 2: Email con formato incorrecto ───────
    it('[INVÁLIDO] retorna 400 con email sin formato válido', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send({ ...signupValido, email: 'no-es-email' });

      expect(response.status).toBe(400);
    });

    // ── CLASE INVÁLIDA 3: Campos obligatorios faltantes ──────
    it('[INVÁLIDO] retorna 400 cuando faltan campos obligatorios', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send({ email: 'laura@colegio.edu.co' }); // Solo email, sin lo demás

      expect(response.status).toBe(400);
    });
  });

  // ═══════════════════════════════════════════════════════════
  // ENDPOINT: GET /api/v1/auth/profile
  // Prueba de protección de ruta (autenticación requerida)
  // ═══════════════════════════════════════════════════════════
  describe('GET /api/v1/auth/profile', () => {
    it('[SEGURIDAD] retorna 401 cuando se accede sin token', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/auth/profile');

      expect(response.status).toBe(401);
    });

    it('[SEGURIDAD] retorna 401 con token malformado', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/auth/profile')
        .set('Authorization', 'Bearer token_invalido_xyz');

      expect(response.status).toBe(401);
    });
  });
});
