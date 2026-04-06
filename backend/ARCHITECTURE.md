/**
 * GUÍA DE ARQUITECTURA DEL BACKEND
 * Sistema de Prevención de Deserción Escolar
 */

# ARQUITECTURA GENERAL

El backend sigue una arquitectura modular basada en NestJS siguiendo principios de **Clean Architecture** y **SOLID**.

## 1. ESTRUCTURA MODULAR

Cada módulo está organizado en capas claramente definidas:

```
modulo/
├── controllers/          # Manejo de solicitudes HTTP
├── services/            # Lógica de negocio
├── dto/                 # Data Transfer Objects (validación)
├── modulo.module.ts     # Definición del módulo
└── index.ts            # Exportaciones públicas
```

### Responsabilidades por capa:

- **Controllers**: 
  - Reciben solicitudes HTTP
  - Validan input básico
  - Llaman servicios
  - Retornan respuestas formateadas
  - Manejan autorización

- **Services**:
  - Contienen toda la lógica de negocio
  - Interactúan con la base de datos (Prisma)
  - Manejan validaciones complejas
  - Lanzan excepciones apropiadas
  - Son reutilizables entre controladores

- **DTOs**:
  - Definen la estructura de datos
  - Incluyen validaciones con class-validator
  - Se transforman automáticamente
  - Documentan el API

## 2. MÓDULOS PRINCIPALES

### auth (Autenticación)
- Servicio de autenticación con email/password
- Generación y validación de JWT
- Guards de autenticación y autorización
- Estrategia JWT con Passport

### usuarios
- CRUD de usuarios
- Encriptación de contraseñas con bcrypt
- Validación de permisos

### instituciones
- Gestión de escuelas/colegios
- Datos de contacto y ubicación

### estudiantes
- CRUD de estudiantes
- Gestión de acudientes (padres/responsables)
- Relaciones con cursos

### academica
- Grados (1° a 11°)
- Cursos (6-A, 6-B, etc.)
- Años lectivos

### riesgo
- Componentes de riesgo (ACADEMICO, SOCIAL, etc.)
- Variables de riesgo (inasistencias, bajo rendimiento, etc.)
- Registro de valores de variables por estudiante
- Cálculo automático de puntajes de riesgo

### alertas
- Creación de alertas cuando se detecta riesgo
- Gestión del ciclo de vida de alertas
- Estadísticas de alertas

### intervenciones
- Registro de acciones preventivas
- Seguimiento de intervenciones
- Resultados y observaciones
- Estadísticas

## 3. FLUJO DE UNA SOLICITUD

```
Solicitud HTTP
    ↓
Router (define ruta)
    ↓
Guard (JwtAuthGuard)
    ↓
Validación JWT
    ↓
Guard (RolesGuard)
    ↓
Validación de roles
    ↓
Controller
    ↓
DTO Validation Pipe
    ↓
Validación automática
    ↓
Service
    ↓
Prisma (Base de datos)
    ↓
Respuesta formateada
    ↓
Cliente
```

## 4. MANEJO DE ERRORES

Excepciones personalizadas para diferentes casos:

- **UnauthorizedException**: Token inválido/expirado, credenciales incorrectas
- **ForbiddenException**: Acceso denegado, rol insuficiente
- **NotFoundException**: Recurso no encontrado
- **ConflictException**: Violación de restricciones únicas

Estrategia:
1. Las excepciones se lanzan desde servicios
2. Los guards y controladores las dejan propagarse
3. NestJS las convierte automáticamente en respuestas HTTP

## 5. BASE DE DATOS (Prisma)

### Características:
- Prisma como ORM
- PostgreSQL como base de datos
- Migrations automáticas
- Type-safe queries
- Seeding para datos iniciales

### Relaciones principales:

```
Institucion (1) ─── (Many) ─ Usuario
Institucion (1) ─── (Many) ─ Estudiante
Institucion (1) ─── (Many) ─ Grado
Grado (1) ───────── (Many) ─ Curso
Curso (1) ────────── (Many) ─ Estudiante
Estudiante (1) ───── (Many) ─ Acudiente
Estudiante (1) ───── (Many) ─ ValorVariableEstudiante
Estudiante (1) ───── (Many) ─ Alerta
Estudiante (1) ───── (Many) ─ Intervencion
ComponenteRiesgo (1) ─ (Many) ─ VariableRiesgo
VariableRiesgo (1) ── (Many) ─ ValorVariableEstudiante
```

## 6. AUTENTICACIÓN Y AUTORIZACIÓN

### JWT (Access Token)
```
Payload:
{
  "sub": "user-id",
  "email": "usuario@institucion.edu.co",
  "rol": "DOCENTE",
  "institucionId": "inst-123"
}
```

### Roles y Permisos:
- **ADMINISTRADOR**: Acceso completo
- **DOCENTE**: Puede registrar valores e intervenciones
- **PSICOORIENTADOR**: Gestión de riesgo y alertas

Implementado mediante:
- JwtAuthGuard: Valida presencia y validez del token
- RolesGuard: Valida que el rol esté en la lista permitida
- Decorador @Roles(): Define roles permitidos en endpoint

## 7. VALIDACIÓN

### Niveles de validación:

1. **DTO Validation Pipe** (automático):
   - Valida tipos de datos
   - Valida restricciones (email, min/max, etc.)
   - Transforma datos automáticamente

2. **Lógica de negocio** (en servicios):
   - Valida existencia de recursos
   - Valida restricciones complejas
   - Lanza excepciones apropiadas

3. **Guards**:
   - Valida autenticación
   - Valida autorización (roles)

## 8. CÁLCULO DE RIESGO

Formula:
```
Puntaje Usuario = Σ (valorVariable * pesoVariable) / Σ pesoVariable

Niveles:
- 0-40: BAJO (Verde #00AA00)
- 40-60: MEDIO (Naranja #FFAA00)
- 60-75: ALTO (Naranja oscuro #FF6600)
- 75-100: CRITICO (Rojo #FF0000)
```

Implementado en: `RiesgoService.calcularRiesgoEstudiante()`

## 9. BUENAS PRÁCTICAS IMPLEMENTADAS

✅ Inyección de dependencias (IoC)
✅ Separación de responsabilidades
✅ Validación en múltiples niveles
✅ Comentarios en código (JSDoc)
✅ Nombres descriptivos
✅ Constantes en enums
✅ Timestamps automáticos (createdAt, updatedAt)
✅ Soft deletes en muchas entidades
✅ Índices en base de datos
✅ Relaciones con cascadas apropiadas

## 10. ESCALABILIDAD

El sistema está preparado para:

- **Múltiples instituciones**: Cada institución es aislada
- **Muchos usuarios**: Índices en email y institucionId
- **Grandes volúmenes de datos**: Queries optimizadas
- **Crecimiento futuro**: Estructura extensible

Recomendaciones para producción:
- Usar Postgres optimizada
- Implementar caché (Redis)
- Agregar logging centralizado
- Implementar rate limiting
- Usar CDN para archivos estáticos
- Agregar monitoreo (APM)
- Implementar scheduled tasks (para alertas automáticas)

---

**Versión**: 1.0.0
**Última actualización**: 2024
**Tecnologías**: NestJS, Prisma, PostgreSQL, TypeScript
