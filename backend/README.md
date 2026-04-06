SISTEMA DE PREVENCIÓN DE DESERCIÓN ESCOLAR - BACKEND

Este es el backend del sistema de prevención de deserción escolar, construido con NestJS, Prisma y PostgreSQL.

## 🏗️ ESTRUCTURA DEL PROYECTO

```
backend/
├── src/
│   ├── common/
│   │   ├── exceptions/        # Excepciones personalizadas
│   │   └── filters/           # Filtros de excepciones
│   ├── modules/
│   │   ├── auth/              # Autenticación JWT
│   │   ├── usuarios/          # Gestión de usuarios
│   │   ├── instituciones/     # Gestión de instituciones
│   │   ├── estudiantes/       # Gestión de estudiantes
│   │   ├── academica/         # Grados, cursos, años lectivos
│   │   ├── riesgo/            # Componentes y variables de riesgo
│   │   ├── alertas/           # Alertas de riesgo
│   │   ├── intervenciones/    # Intervenciones
│   │   └── prisma/            # Configuración de Prisma
│   ├── app.module.ts          # Módulo principal
│   └── main.ts                # Punto de entrada
├── prisma/
│   ├── schema.prisma          # Esquema de base de datos
│   └── seed.ts                # Datos iniciales
├── package.json               # Dependencias
├── tsconfig.json              # Configuración de TypeScript
├── .env.example               # Variables de entorno (ejemplo)
└── README.md                  # Este archivo

## 🚀 INSTALACIÓN

### Requisitos
- Node.js 18+
- npm o yarn
- PostgreSQL 12+

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repo>
   cd backend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tus valores
   ```

4. **Crear la base de datos**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Popular datos iniciales (opcional)**
   ```bash
   npx prisma db seed
   ```

## 🔧 DESARROLLO

### Iniciar servidor en modo desarrollo
```bash
npm run start:dev
```

El servidor iniciará en `http://localhost:3000`

### Compilar para producción
```bash
npm run build
```

### Iniciar en producción
```bash
npm run start:prod
```

## 📚 ENDPOINTS PRINCIPALES

### Autenticación
- **POST /api/v1/auth/login** - Iniciar sesión
  ```json
  {
    "email": "usuario@institucion.edu.co",
    "password": "miPassword123"
  }
  ```

### Usuarios
- **POST /api/v1/usuarios** - Crear usuario (ADMIN)
- **GET /api/v1/usuarios** - Obtener todos (ADMIN)
- **GET /api/v1/usuarios/:id** - Obtener por ID
- **PUT /api/v1/usuarios/:id** - Actualizar
- **DELETE /api/v1/usuarios/:id** - Eliminar (ADMIN)

### Estudiantes
- **POST /api/v1/estudiantes** - Crear estudiante (ADMIN)
- **GET /api/v1/estudiantes** - Obtener todos
- **GET /api/v1/estudiantes/:id** - Obtener por ID
- **PUT /api/v1/estudiantes/:id** - Actualizar (ADMIN)
- **DELETE /api/v1/estudiantes/:id** - Eliminar (ADMIN)

### Instituciones
- **POST /api/v1/instituciones** - Crear institución (ADMIN)
- **GET /api/v1/instituciones** - Obtener todas (ADMIN)
- **GET /api/v1/instituciones/:id** - Obtener por ID
- **PUT /api/v1/instituciones/:id** - Actualizar (ADMIN)
- **DELETE /api/v1/instituciones/:id** - Eliminar (ADMIN)

### Académica
- **POST /api/v1/academica/grados** - Crear grado (ADMIN)
- **GET /api/v1/academica/grados** - Obtener grados
- **POST /api/v1/academica/cursos** - Crear curso (ADMIN)
- **GET /api/v1/academica/cursos** - Obtener cursos
- **POST /api/v1/academica/anos-lectivos** - Crear año lectivo (ADMIN)

### Riesgo
- **POST /api/v1/riesgo/componentes** - Crear componente (ADMIN)
- **GET /api/v1/riesgo/componentes** - Obtener componentes
- **POST /api/v1/riesgo/variables** - Crear variable (ADMIN, PSICO)
- **GET /api/v1/riesgo/variables** - Obtener variables
- **POST /api/v1/riesgo/valores** - Registrar valor (ADMIN, PSICO, DOCENTE)
- **GET /api/v1/riesgo/estudiantes/:id/riesgo/:anoId** - Calcular riesgo

### Alertas
- **POST /api/v1/alertas** - Crear alerta (ADMIN, PSICO)
- **GET /api/v1/alertas** - Obtener alertas activas
- **GET /api/v1/alertas/estudiante/:id** - Alertas de estudiante
- **PUT /api/v1/alertas/:id/cerrar** - Cerrar alerta (ADMIN, PSICO)

### Intervenciones
- **POST /api/v1/intervenciones** - Crear intervención (ADMIN, PSICO, DOCENTE)
- **GET /api/v1/intervenciones** - Obtener intervenciones
- **GET /api/v1/intervenciones/estudiante/:id** - Intervenciones de estudiante
- **PUT /api/v1/intervenciones/:id** - Actualizar intervención
- **PUT /api/v1/intervenciones/:id/completar** - Marcar como completada

## 🔐 AUTENTICACIÓN

El sistema usa **JWT (JSON Web Tokens)** para autenticación.

### Flujo de autenticación:

1. **Login**: Usuario envía email y contraseña
2. **Validación**: Sistema valida credenciales
3. **Generación de token**: Se genera un JWT válido por 7 días
4. **Uso del token**: El cliente envía el token en cada solicitud

```
Authorization: Bearer <token-jwt>
```

## 👥 ROLES Y PERMISOS

- **ADMINISTRADOR**: Acceso completo a todas las funciones
- **DOCENTE**: Puede registrar valores de variables e intervenciones
- **PSICOORIENTADOR**: Puede crear variables, alertas e intervenciones

## 📊 ESQUEMA DE BASE DE DATOS

Ver `prisma/schema.prisma` para detalle completo.

### Entidades principales:
- **Institucion**: Escuelas y colegios
- **Usuario**: Usuarios del sistema
- **Estudiante**: Alumnos matriculados
- **Acudiente**: Padres/responsables
- **Grado**: Niveles académicos (1-11)
- **Curso**: Secciones de grados (6-A, 6-B, etc)
- **AñoLectivo**: Períodos escolares
- **ComponenteRiesgo**: Agrupa variables (ACADEMICO, SOCIAL, etc)
- **VariableRiesgo**: Indicadores de riesgo (inasistencias, bajo rendimiento, etc)
- **ValorVariableEstudiante**: Registros de valores de variables
- **NivelRiesgo**: Rangos de riesgo (BAJO, MEDIO, ALTO, CRITICO)
- **Alerta**: Notificaciones de riesgo
- **Intervencion**: Acciones preventivas

## 🧪 TESTING

```bash
# Ejecutar tests
npm run test

# Tests con cobertura
npm run test:cov

# Tests en modo watch
npm run test:watch
```

## 📝 LINTING Y FORMATO

```bash
# Linting
npm run lint

# Formatear código
npm run format
```

## 🛠️ VARIABLES DE ENTORNO

```env
# Base de datos PostgreSQL
DATABASE_URL=postgresql://usuario:password@localhost:5432/inapp_db

# JWT
JWT_SECRET=tu_clave_super_secreta_aqui_cambiar_en_produccion
JWT_EXPIRATION=7d

# Servidor
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*
```

## 📦 DEPENDENCIAS PRINCIPALES

- **@nestjs/core**: Framework NestJS
- **@nestjs/jwt**: Autenticación JWT
- **@nestjs/passport**: Integración con Passport.js
- **@nestjs/config**: Gestión de variables de entorno
- **prisma**: ORM para PostgreSQL
- **class-validator**: Validación de DTOs
- **class-transformer**: Transformación de datos
- **bcrypt**: Encriptación de contraseñas
- **passport-jwt**: Estrategia JWT para Passport

## 🚀 DEPLOYMENT

### Usando Docker

1. Construir imagen:
   ```bash
   docker build -t inapp-backend .
   ```

2. Ejecutar contenedor:
   ```bash
   docker run -p 3000:3000 --env-file .env inapp-backend
   ```

### Usando Heroku

1. Login en Heroku:
   ```bash
   heroku login
   ```

2. Crear aplicación:
   ```bash
   heroku create nombre-app
   ```

3. Configurar variables:
   ```bash
   heroku config:set DATABASE_URL=...
   heroku config:set JWT_SECRET=...
   ```

4. Hacer push:
   ```bash
   git push heroku main
   ```

## 📞 SOPORTE

Para preguntas o problemas, contacta al equipo de desarrollo.

## 📄 LICENCIA

MIT

---

**Creado por**: Arquitecto de Software Senior
**Fecha**: 2024
**Tecnologías**: NestJS, Prisma, PostgreSQL, TypeScript
