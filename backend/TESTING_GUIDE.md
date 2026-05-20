 # GUÍA VISUAL DE PRUEBAS — CAJA BLANCA Y CAJA NEGRA

**Proyecto:** AppMicole — NestJS + TypeScript + Jest  
**Propósito:** Aprender a diseñar y escribir pruebas de forma autónoma

---

## ¿QUÉ ES CADA TIPO DE PRUEBA?

```
┌─────────────────────────────────┐    ┌─────────────────────────────────┐
│        CAJA BLANCA              │    │         CAJA NEGRA              │
│        (Unit Test)              │    │         (E2E Test)              │
│                                 │    │                                 │
│  Lees el código fuente.         │    │  NO lees el código fuente.      │
│  Pruebas cada rama interna.     │    │  Solo usas el endpoint HTTP.    │
│                                 │    │                                 │
│  INPUT → [ves el código] →      │    │  INPUT → [caja opaca] →        │
│          OUTPUT                 │    │           OUTPUT                │
│                                 │    │                                 │
│  PREGUNTA:                      │    │  PREGUNTA:                      │
│  "¿Qué pasa si este IF          │    │  "¿El endpoint responde con     │
│   recibe null?"                 │    │   el HTTP correcto?"            │
└─────────────────────────────────┘    └─────────────────────────────────┘
       HERRAMIENTAS: Jest + mocks              HERRAMIENTAS: supertest
       CARPETA: src/**/*.spec.ts              CARPETA: test/*.e2e-spec.ts
```

---

## PARTE 1 — CAJA BLANCA (UNIT TESTS)

### Paso 1: Leer el código y dibujar el árbol de ramas

Antes de escribir un solo test, **dibuja en papel** el árbol de decisión del método.

**Método real del proyecto — `crearComponente` en `riesgo.service.ts`:**

```typescript
async crearComponente(dto: CreateComponenteDto, institucionId: string) {

  const componenteExistente = await this.prismaService.componenteRiesgo.findFirst({
    where: { nombre: dto.nombre, institucionId },
  });

  if (componenteExistente) {                        // ← RAMA 1
    throw new ConflictException('...');
  }
                                                    // ← RAMA 2 (RAMA 1 fue false)
  return await this.prismaService.componenteRiesgo.create({ ... });
}
```

**Árbol de ramas:**
```
crearComponente()
│
├─── componenteExistente !== null  →  throw ConflictException   [RAMA 1]
│
└─── componenteExistente === null  →  return componenteCreado   [RAMA 2]
```

**Regla:** Necesitas exactamente **1 test por rama** = 2 tests para este método.

---

### Paso 2: Identificar los mocks necesarios

En los tests unitarios **no hay base de datos real**. Reemplazas Prisma con funciones falsas (mocks).

**¿Cómo saber qué mockear?** Lee el método y anota cada llamada a `this.prismaService.xxx`:

```
crearComponente() llama a:
  1. prismaService.componenteRiesgo.findFirst  ← debes mockear esto
  2. prismaService.componenteRiesgo.create     ← debes mockear esto
```

**Qué retorna cada mock según la rama:**

| Rama | findFirst retorna | create retorna |
|------|------------------|----------------|
| RAMA 1 (conflicto) | un objeto (ya existe) | — (nunca se llega aquí) |
| RAMA 2 (éxito) | null (no existe) | el objeto creado |

---

### Paso 3: Escribir los tests

**Estructura fija de todo test unitario:**

```typescript
it('descripción: QUÉ hace + resultado esperado', async () => {
  // ARRANGE — Preparar el escenario (configurar mocks)
  mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(/* valor */);

  // ACT — Ejecutar el método
  const resultado = service.crearComponente(dto, 'inst-123');

  // ASSERT — Verificar el resultado
  await expect(resultado).rejects.toThrow(ConflictException);
});
```

**Test completo para RAMA 1 (componente duplicado):**

```typescript
it('[RAMA 1] lanza ConflictException cuando el componente ya existe', async () => {
  // ARRANGE: findFirst retorna un objeto → "ya existe"
  mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce({
    id: 'comp-existente', nombre: 'Ausentismo', institucionId: 'inst-123'
  });

  const dto = { nombre: 'Ausentismo', descripcion: 'Prueba' };

  // ACT + ASSERT juntos cuando esperas una excepción:
  await expect(
    service.crearComponente(dto, 'inst-123')
  ).rejects.toThrow(ConflictException);
});
```

**Test completo para RAMA 2 (camino feliz):**

```typescript
it('[RAMA 2] crea el componente cuando no existe previamente', async () => {
  // ARRANGE: findFirst retorna null → "no existe aún"
  mockPrisma.componenteRiesgo.findFirst.mockResolvedValueOnce(null);
  // create retorna el objeto nuevo
  mockPrisma.componenteRiesgo.create.mockResolvedValueOnce({
    id: 'comp-nuevo', nombre: 'Ausentismo', institucionId: 'inst-123'
  });

  const dto = { nombre: 'Ausentismo', descripcion: 'Controla faltas' };

  // ACT
  const resultado = await service.crearComponente(dto, 'inst-123');

  // ASSERT
  expect(resultado).toHaveProperty('id', 'comp-nuevo');
  expect(mockPrisma.componenteRiesgo.create).toHaveBeenCalledTimes(1);
});
```

---

### Paso 4: Ejercicio guiado — Analiza `crearVariable`

Abre [src/modules/riesgo/services/riesgo.service.ts](src/modules/riesgo/services/riesgo.service.ts) y lee el método `crearVariable`. Luego, **antes de ver la respuesta**, intenta:

1. Dibujar el árbol de ramas
2. Contar cuántos tests necesitas
3. Identificar qué mocks usar en cada test

**Árbol real (compara el tuyo):**

```
crearVariable()
│
├─── componente === null                     →  throw NotFoundException  [RAMA 1]
├─── componente.institucionId !== miInst     →  throw NotFoundException  [RAMA 2]
├─── variableExistente !== null              →  throw ConflictException  [RAMA 3]
├─── dto.peso fue enviado                    →  usa dto.peso             [RAMA 4]
├─── dto.peso NO fue enviado (undefined)     →  usa 1.0 por defecto      [RAMA 5]
└─── todo válido, peso especificado          →  return variable creada   [CAMINO FELIZ]
```

**Total: 6 tests.** Puedes ver la solución implementada en  
[src/modules/riesgo/services/riesgo.service.spec.ts](src/modules/riesgo/services/riesgo.service.spec.ts)

---

### Paso 5: Verificar la cobertura de ramas

```powershell
cd backend
npx jest --coverage --testPathPattern="riesgo.service"
```

Busca la columna `Branch` en el output:

```
File                  | Branch |
----------------------|--------|
riesgo.service.ts     |  100%  |  ← Todas las ramas cubiertas
alertas.service.ts    |   40%  |  ← Faltan ramas por cubrir
```

Para ver línea a línea qué falta, ejecuta `npx jest --coverage` y abre:
```
backend/coverage/lcov-report/index.html
```
Las líneas en **rojo** = ramas que ningún test ejecuta aún.

---

## CÓMO ANALIZAR UN MÉTODO NUEVO: EJEMPLO PASO A PASO

**Método a analizar: `crearAlerta` en `alertas.service.ts`**

```typescript
async crearAlerta(dto: CreateAlertaDto) {
  const estudiante = await this.prismaService.estudiante.findUnique(...);
  if (!estudiante) throw new NotFoundException('Estudiante');        // RAMA 1

  const variable = await this.prismaService.variableRiesgo.findUnique(...);
  if (!variable) throw new NotFoundException('Variable de riesgo'); // RAMA 2

  const nivel = await this.prismaService.nivelRiesgo.findUnique(...);
  if (!nivel) throw new NotFoundException('Nivel de riesgo');       // RAMA 3

  const anoLectivo = await this.prismaService.anioLectivo.findUnique(...);
  if (!anoLectivo) throw new NotFoundException('Año lectivo');      // RAMA 4

  return await this.prismaService.alerta.create({ ... });           // CAMINO FELIZ
}
```

**Tabla de mocks por test:**

| Test | estudiante | variable | nivel | anoLectivo | Resultado esperado |
|------|------------|----------|-------|------------|--------------------|
| RAMA 1 | `null` | — | — | — | `throw NotFoundException` |
| RAMA 2 | `obj` | `null` | — | — | `throw NotFoundException` |
| RAMA 3 | `obj` | `obj` | `null` | — | `throw NotFoundException` |
| RAMA 4 | `obj` | `obj` | `obj` | `null` | `throw NotFoundException` |
| CAMINO FELIZ | `obj` | `obj` | `obj` | `obj` | retorna alerta creada |

**Regla clave:** En RAMA 2 debes mockear `estudiante = obj` (devuelve algo) para que el código llegue a verificar la variable. Los mocks se consumen **en orden secuencial**, uno por llamada.

---

## PARTE 2 — CAJA NEGRA (E2E TESTS)

### Paso 1: Identificar el contrato del endpoint

No leas el código fuente. Solo necesitas saber:
- URL y método HTTP
- Qué campos recibe el body
- Qué códigos HTTP devuelve

**Ejemplo: `POST /api/v1/auth/login`**

```
Campos del body: { email, password }
Reglas conocidas (como usuario del sistema):
  - Email no existe       → 401
  - Contraseña incorrecta → 401
  - Usuario inactivo      → 401
  - Datos faltantes       → 400
  - Todo correcto         → 201 + { access_token, usuario }
```

---

### Paso 2: Diseñar las clases de equivalencia

Agrupa todas las entradas posibles en clases donde el sistema se comporta igual. Solo necesitas UN representante por clase.

```
POST /api/v1/auth/login — Clases de equivalencia:

CLASE A — Email no registrado
  Representante: { email: "noexiste@test.com", password: "cualquiera" }
  HTTP esperado: 401

CLASE B — Contraseña incorrecta
  Representante: { email: válido, password: "incorrecta" }
  HTTP esperado: 401

CLASE C — Formato de email inválido
  Representante: { email: "sin-arroba", password: "123" }
  HTTP esperado: 400
  (No necesitas probar "sin-arroba", "@solominio", "" por separado)

CLASE D — Body vacío
  Representante: {}
  HTTP esperado: 400

CLASE E — Credenciales correctas
  Representante: { email: válido, password: correcta }
  HTTP esperado: 201 + { access_token }
```

---

### Paso 3: Escribir los tests E2E

**Estructura fija:**

```typescript
it('[CLASE A] retorna 401 si el email no está registrado', async () => {
  // ARRANGE: Prisma no encuentra el usuario
  prismaMock.usuario.findUnique.mockResolvedValueOnce(null);

  // ACT: petición HTTP real
  const response = await request(app.getHttpServer())
    .post('/api/v1/auth/login')
    .send({ email: 'noexiste@test.com', password: '123' });

  // ASSERT: solo lo observable desde fuera
  expect(response.status).toBe(401);
  expect(response.body).toHaveProperty('message');
  // NO llames a service.login() ni verifiques lógica interna
});
```

**Diferencia visual caja blanca vs caja negra:**

```typescript
// CAJA BLANCA (unit test):
const resultado = service.login(dto);
await expect(resultado).rejects.toThrow(UnauthorizedException);

// CAJA NEGRA (e2e test):
const response = await request(app).post('/api/v1/auth/login').send(dto);
expect(response.status).toBe(401);
```

---

### Paso 4: Ejercicio — Diseña los tests para `POST /api/v1/estudiantes`

Sin mirar el código fuente, responde y escribe los tests:

| Clase | Condición | HTTP esperado |
|-------|-----------|---------------|
| A | Sin token JWT | 401 |
| B | Todos los datos válidos | 201 |
| C | Documento ya registrado | 409 |
| D | Campo obligatorio faltante | 400 |
| E | `cursoId` inexistente | 404 |
| F | Valor inválido en `sexo` | 400 |

Puedes comparar con [test/estudiantes.e2e-spec.ts](test/estudiantes.e2e-spec.ts).

---

## CREAR UN NUEVO ARCHIVO DE TESTS DESDE CERO

### Plantilla — Unit Test (caja blanca)

Crea el archivo junto al servicio: `src/modules/intervenciones/services/intervenciones.service.spec.ts`

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { IntervencionesService } from './intervenciones.service';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException, NotFoundException } from '@common/exceptions';

describe('IntervencionesService - CAJA BLANCA', () => {
  let service: IntervencionesService;

  const mockPrisma = {
    intervencion: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    // Agrega las entidades que use el servicio
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IntervencionesService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<IntervencionesService>(IntervencionesService);
  });

  afterEach(() => {
    jest.resetAllMocks(); // Limpia los mocks entre cada test
  });

  describe('crearIntervencion', () => {
    it('[RAMA 1] lanza NotFoundException si el estudiante no existe', async () => {
      mockPrisma.intervencion.findUnique.mockResolvedValueOnce(null);
      // await expect(service.crearIntervencion(dto)).rejects.toThrow(NotFoundException);
    });

    it('[CAMINO FELIZ] crea la intervención correctamente', async () => {
      // completar con mocks y aserciones
    });
  });
});
```

### Plantilla — E2E Test (caja negra)

Crea el archivo en: `test/intervenciones.e2e-spec.ts`

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/modules/prisma/prisma.service';

const prismaMock = {
  usuario: { findUnique: jest.fn(), create: jest.fn() },
  // Agrega las entidades del módulo
};

describe('Intervenciones E2E - CAJA NEGRA', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(() => app.close());
  afterEach(() => jest.resetAllMocks());

  describe('POST /api/v1/intervenciones', () => {
    it('[CLASE A] retorna 401 sin token', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/intervenciones')
        .send({ descripcion: 'Test' });

      expect(response.status).toBe(401);
    });

    it('[CLASE B] crea intervención con datos válidos', async () => {
      // mockear datos necesarios...
      const response = await request(app.getHttpServer())
        .post('/api/v1/intervenciones')
        .set('Authorization', 'Bearer TOKEN_AQUI')
        .send({ /* datos válidos */ });

      expect(response.status).toBe(201);
    });
  });
});
```

---

## COMANDOS DE REFERENCIA RÁPIDA

```powershell
# Ejecutar todos los tests unitarios
npx jest --no-coverage

# Ejecutar un módulo específico
npx jest riesgo.service.spec --no-coverage
npx jest auth.service.spec --no-coverage
npx jest estudiantes.service.spec --no-coverage

# Ver cobertura de ramas
npx jest --coverage

# Solo los tests E2E
npx jest --config test/jest-e2e.json --no-coverage

# Modo observador: re-ejecuta al guardar
npx jest --watch
```

---

## CHECKLIST ANTES DE ESCRIBIR CUALQUIER TEST

```
CAJA BLANCA — marcar antes de escribir el primer test:
  [ ] Lei el método completo de principio a fin
  [ ] Dibuje el árbol de ramas (en papel)
  [ ] Conté 1 test por rama + 1 camino feliz
  [ ] Anoté todas las llamadas a this.prismaService.xxx
  [ ] Sé qué retorna cada mock en cada rama
  [ ] El nombre del test dice QUÉ escenario y QUÉ resultado

CAJA NEGRA — marcar antes de escribir el primer test:
  [ ] Conozco la URL, método HTTP y campos del body
  [ ] Diseñé la tabla de clases de equivalencia
  [ ] Sé el código HTTP esperado para cada clase
  [ ] Los mocks de Prisma están configurados por escenario
  [ ] Solo verifico status HTTP y estructura del body (no lógica interna)
```

---

## ERRORES COMUNES Y SOLUCIONES

### "Received promise resolved instead of rejected"
El test espera una excepción pero el código retornó sin error.

```typescript
// Causa: mocks en orden incorrecto
// Si el servicio llama primero curso.findUnique y luego estudiante.findUnique:
mockPrisma.curso.findUnique.mockResolvedValueOnce(mockCurso);    // primero
mockPrisma.estudiante.findUnique.mockResolvedValueOnce(null);    // segundo
```

### "Expected: X, Received: undefined"
El mock ya se consumió y retornó `undefined` para el siguiente test.

```typescript
// Solución: usar resetAllMocks() no clearAllMocks()
afterEach(() => jest.resetAllMocks());
```

### "toHaveBeenCalledWith — Expected vs Received no coincide"
El servicio fue actualizado pero el test no. El error muestra exactamente qué campo falta:

```
- Expected: { where: { id: '123' } }
+ Received: { where: { id: '123' }, include: { grado: true } }

// Solución: actualiza el test, o usa objectContaining si no quieres
// verificar campos adicionales:
expect(mockPrisma.estudiante.findMany).toHaveBeenCalledWith(
  expect.objectContaining({ where: { id: '123' } })
);
```

### "Cannot find module '@modules/...'"
Los path aliases no están en la config de Jest.

```javascript
// jest.config.js debe tener:
moduleNameMapper: {
  '^@modules/(.*)$': '<rootDir>/src/modules/$1',
  '^@common/(.*)$': '<rootDir>/src/common/$1',
  '^@/(.*)$': '<rootDir>/src/$1',
}
```

---

## ESTADO ACTUAL DEL PROYECTO

```
Tests: 200 pasando / 200 total — 18 suites
```

### Tests de Caja Blanca (Unit Tests) — todos PASANDO
| Archivo | Tests |
|---------|-------|
| [src/modules/auth/services/auth.service.spec.ts](src/modules/auth/services/auth.service.spec.ts) | 15 |
| [src/modules/auth/services/jwt.service.spec.ts](src/modules/auth/services/jwt.service.spec.ts) | 6 |
| [src/modules/riesgo/services/riesgo.service.spec.ts](src/modules/riesgo/services/riesgo.service.spec.ts) | 13 |
| [src/modules/reportes/reportes.service.spec.ts](src/modules/reportes/reportes.service.spec.ts) | 12 |
| [src/modules/instituciones/services/instituciones.service.spec.ts](src/modules/instituciones/services/instituciones.service.spec.ts) | 9 |
| [src/modules/estudiantes/services/estudiantes.service.spec.ts](src/modules/estudiantes/services/estudiantes.service.spec.ts) | 16 |

### Tests de Caja Negra (E2E) — pendientes de entorno
| Archivo | Endpoints |
|---------|-----------|
| [test/auth.e2e-spec.ts](test/auth.e2e-spec.ts) | login, signup, profile |
| [test/estudiantes.e2e-spec.ts](test/estudiantes.e2e-spec.ts) | CRUD estudiantes |

## 📚 CONCEPTOS FUNDAMENTALES

### ¿Qué es una prueba de Caja Blanca?

```
  ┌─────────────────────────────────────┐
  │         CAJA BLANCA (White-box)     │
  │                                     │
  │  Tú conoces el código interno:      │
  │  - ifs / elses                      │
  │  - bucles                           │
  │  - condiciones                      │
  │  - rutas de ejecución               │
  │                                     │
  │  META: cubrir TODOS los caminos     │
  └─────────────────────────────────────┘
```

**Analogía:** Es como probar la cocina de un restaurante — conoces la receta,
los ingredientes y cómo se prepara cada plato. Pruebas cada paso de la receta.

**En código, significa:**
- Un test por cada rama `if/else`
- Un test por cada condición de validación
- Un test para el "camino feliz" (todo sale bien)
- Un test para cada posible error

---

### ¿Qué es una prueba de Caja Negra?

```
  ┌─────────────────────────────────────┐
  │         CAJA NEGRA (Black-box)      │
  │                                     │
  │  Solo ves la entrada y la salida:   │
  │                                     │
  │  INPUT → [??? código ???] → OUTPUT  │
  │                                     │
  │  NO importa cómo funciona adentro   │
  │  Solo importa: ¿responde bien?      │
  └─────────────────────────────────────┘
```

**Analogía:** Es como ser cliente del restaurante — no sabes cómo cocinan,
solo evalúas: ¿llegó el plato correcto? ¿está bien preparado? ¿tardó razonable?

**En código, significa:**
- Hacer una petición HTTP real a un endpoint
- Verificar el código de estado (200, 400, 401, 404, 409...)
- Verificar la estructura del body de respuesta
- NO mirar el código fuente del controlador o servicio

---

## 🔬 TÉCNICAS DE DISEÑO DE PRUEBAS

### 1. Partición de Equivalencias (para caja negra)

Divide los valores de entrada en "clases" que deberían comportarse igual.

**Ejemplo para el campo `email`:**
| Clase | Ejemplos | Resultado esperado |
|-------|----------|-------------------|
| ✅ Válida | `usuario@colegio.edu.co` | 200/201 |
| ❌ Sin @  | `usuariocolegio.edu.co`  | 400 |
| ❌ Vacío  | `""`                     | 400 |
| ❌ Solo @  | `@`                     | 400 |

**Regla:** Solo necesitas UN test por clase. No necesitas probar 100 emails inválidos distintos.

---

### 2. Análisis de Valores Límite (para caja negra)

Prueba los valores en los extremos de cada rango.

**Ejemplo para una nota (0-100):**
| Valor | Tipo | Por qué |
|-------|------|---------|
| -1    | ❌ Límite inferior inválido | Por debajo del mínimo |
| 0     | ✅ Límite inferior válido | El mínimo exacto |
| 1     | ✅ Justo sobre el mínimo | |
| 50    | ✅ Valor medio | |
| 99    | ✅ Justo bajo el máximo | |
| 100   | ✅ Límite superior válido | El máximo exacto |
| 101   | ❌ Límite superior inválido | Por encima del máximo |

---

### 3. Cobertura de Ramas (para caja blanca)

Para cada `if`, debes tener al menos un test donde la condición es `true` y uno donde es `false`.

**Ejemplo de código real en este proyecto:**

```typescript
// auth.service.ts - método login
async login(loginDto: LoginDto) {
  const usuario = await this.prismaService.usuario.findUnique(...);

  if (!usuario) {                              // ← RAMA A
    throw new UnauthorizedException(...);
  }

  if (!usuario.activo) {                       // ← RAMA B
    throw new UnauthorizedException(...);
  }

  const contrasenaValida = await compare(...);
  if (!contrasenaValida) {                     // ← RAMA C
    throw new UnauthorizedException(...);
  }

  // ... código del camino feliz              // ← RAMA D (todas las anteriores false)
}
```

**Tests necesarios:**
```
Test 1: usuario === null      → activa RAMA A (lanza error)
Test 2: usuario.activo=false  → activa RAMA B (lanza error)
Test 3: contraseña inválida   → activa RAMA C (lanza error)
Test 4: todo válido           → activa RAMA D (retorna token)
```

---

## 🛠️ CÓMO ESCRIBIR UN TEST PASO A PASO

### Estructura AAA (Arrange-Act-Assert)

Todo test tiene exactamente 3 partes:

```typescript
it('descripción clara de qué se prueba', async () => {
  // ── ARRANGE: Preparar el escenario ──────────────────
  // (Configurar mocks, crear datos de prueba)
  prisma.usuario.findUnique.mockResolvedValue(null);
  const loginDto = { email: 'x@x.com', password: '123' };

  // ── ACT: Ejecutar la acción que se prueba ────────────
  // (Llamar al método o hacer la petición HTTP)
  const resultado = service.login(loginDto);

  // ── ASSERT: Verificar el resultado ───────────────────
  // (¿Se obtuvo lo esperado?)
  await expect(resultado).rejects.toThrow(UnauthorizedException);
});
```

---

### Escribir un test de CAJA BLANCA (Unit Test)

**Paso 1:** Lee el código fuente del método que vas a probar.

**Paso 2:** Dibuja el árbol de ramas:
```
login()
├── usuario no existe → throw UnauthorizedException
├── usuario inactivo  → throw UnauthorizedException  
├── contraseña mala   → throw UnauthorizedException
└── todo ok           → return { access_token, usuario }
```

**Paso 3:** Escribe un test por cada hoja del árbol.

**Paso 4:** Ejecuta con cobertura para verificar:
```powershell
cd backend
npm run test:cov
```

**Paso 5:** Revisa el reporte en `coverage/lcov-report/index.html`.
- Verde = cubierto ✅
- Rojo = no cubierto ❌ → necesitas más tests

---

### Escribir un test de CAJA NEGRA (E2E Test)

**Paso 1:** Identifica el endpoint a probar (ej: `POST /api/v1/auth/login`).

**Paso 2:** Define las particiones de equivalencia (tabla de clases).

**Paso 3:** Para cada clase, escribe un test:

```typescript
it('[CLASE] descripción del escenario', async () => {
  // Preparar mocks si es necesario
  prisma.usuario.findUnique.mockResolvedValue(null);

  // Hacer la petición HTTP
  const response = await request(app.getHttpServer())
    .post('/api/v1/auth/login')
    .send({ email: 'no-existe@x.com', password: '123' });

  // Verificar solo lo externo: código HTTP y estructura del body
  expect(response.status).toBe(401);
  expect(response.body).toHaveProperty('message');
  // NO verificar lógica interna aquí
});
```

**Paso 4:** Ejecutar las pruebas E2E:
```powershell
cd backend
npm run test:e2e
```

---

## 🚀 EJECUTAR LAS PRUEBAS

### Comandos disponibles

```powershell
# Dentro de la carpeta backend/

# ── Pruebas unitarias (caja blanca) ─────────────────────────
npm test                    # Ejecutar todos los tests unitarios
npm run test:watch          # Modo observador (re-ejecuta al guardar)
npm run test:cov            # Ejecutar con reporte de cobertura

# ── Pruebas E2E (caja negra) ─────────────────────────────────
npm run test:e2e            # Ejecutar pruebas end-to-end

# ── Un solo archivo ──────────────────────────────────────────
npx jest riesgo.service.spec.ts          # Solo pruebas del servicio de riesgo
npx jest auth.service.spec.ts            # Solo pruebas del servicio de auth
npx jest --testPathPattern="e2e"         # Solo pruebas E2E
```

---

### Interpretar los resultados

```
 PASS  src/modules/auth/services/auth.service.spec.ts
  AuthService
    login
      ✓ debería autenticar usuario... (45ms)   ← ✅ Pasó
      ✗ debería lanzar error...       (12ms)   ← ❌ Falló

Test Suites: 1 failed, 3 passed, 4 total
Tests:       1 failed, 15 passed, 16 total
```

Cuando falla un test, verás:
```
● AuthService › login › debería lanzar error si usuario inactivo

  expect(received).rejects.toThrow()

  Expected: UnauthorizedException
  Received: "sin excepción"
```
→ Significa que tu código NO lanza la excepción esperada. Revisa el servicio.

---

### Reporte de cobertura

Después de `npm run test:cov`, abre en el navegador:
```
backend/coverage/lcov-report/index.html
```

Verás una tabla como:
```
File                    | Stmts | Branch | Funcs | Lines
------------------------|-------|--------|-------|------
auth.service.ts         |  95%  |  88%   |  100% | 95%
riesgo.service.ts       |  72%  |  60%   |  80%  | 72%  ← Necesita más tests
```

**Objetivo recomendado:** ≥ 80% en Branch Coverage.

---

## 📁 ARCHIVOS DE PRUEBA EN ESTE PROYECTO

### Pruebas de Caja Blanca (Unit Tests)
| Archivo | Módulo | Métodos cubiertos |
|---------|--------|------------------|
| [src/modules/auth/services/auth.service.spec.ts](backend/src/modules/auth/services/auth.service.spec.ts) | Auth | `login`, `signup`, `encriptarPassword`, `validarPassword` |
| [src/modules/auth/services/jwt.service.spec.ts](backend/src/modules/auth/services/jwt.service.spec.ts) | JWT | `generarToken`, `validarToken`, `decodificarToken` |
| [src/modules/auth/controllers/auth.controller.spec.ts](backend/src/modules/auth/controllers/auth.controller.spec.ts) | Auth Controller | `login` |
| [src/modules/estudiantes/services/estudiantes.service.spec.ts](backend/src/modules/estudiantes/services/estudiantes.service.spec.ts) | Estudiantes | `crearEstudiante`, `obtenerTodos`, `obtenerPorId` |
| [src/modules/alertas/services/alertas.service.spec.ts](backend/src/modules/alertas/services/alertas.service.spec.ts) | Alertas | `crearAlerta` |
| [src/modules/riesgo/services/riesgo.service.spec.ts](backend/src/modules/riesgo/services/riesgo.service.spec.ts) | Riesgo | `crearComponente`, `crearVariable`, `obtenerComponentes` |

### Pruebas de Caja Negra (E2E Tests)
| Archivo | Endpoints cubiertos |
|---------|---------------------|
| [test/auth.e2e-spec.ts](backend/test/auth.e2e-spec.ts) | `POST /auth/login`, `POST /auth/signup`, `GET /auth/profile` |
| [test/estudiantes.e2e-spec.ts](backend/test/estudiantes.e2e-spec.ts) | `GET /estudiantes`, `POST /estudiantes`, `GET /estudiantes/:id` |

---

## ✏️ EJERCICIOS PARA PRACTICAR

### Ejercicio 1 — Caja Blanca
Abre [riesgo.service.ts](backend/src/modules/riesgo/services/riesgo.service.ts) y encuentra el método `crearVariable`.
1. Dibuja el árbol de ramas en papel
2. Compara con los tests en `riesgo.service.spec.ts`
3. ¿Hay alguna rama no cubierta?

### Ejercicio 2 — Caja Negra
Sin mirar el código de `asistencias.service.ts`, diseña tests para:
`POST /api/v1/asistencias`

Pregúntate:
- ¿Qué datos válidos enviarías?
- ¿Qué clases inválidas existen?
- ¿Qué códigos HTTP esperas en cada caso?

### Ejercicio 3 — Valores Límite
El módulo `riesgo` tiene variables con un campo `peso` (número decimal).
1. Identifica los valores límite (¿puede ser 0? ¿negativo? ¿mayor que 10?)
2. Escribe tests para cada límite
3. Ejecuta y verifica el comportamiento real

---

## 🔑 REGLAS DE ORO

| # | Regla |
|---|-------|
| 1 | Cada test prueba UNA sola cosa |
| 2 | El nombre del test describe el escenario y el resultado esperado |
| 3 | Los tests no dependen unos de otros (son independientes) |
| 4 | Siempre usa `afterEach(() => jest.clearAllMocks())` para limpiar mocks |
| 5 | En caja blanca: enfócate en **ramas**, en caja negra: enfócate en **HTTP** |
| 6 | Un test que siempre pasa (sin importar el código) no sirve de nada |
| 7 | Si el test falla y no entiendes por qué → el test encontró un bug real |
