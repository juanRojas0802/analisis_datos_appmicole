# UNIVERSIDAD PILOTO DE COLOMBIA SAM
## FACULTAD DE INGENIERIA - PROGRAMA DE INGENIERIA DE SISTEMAS

# MANUAL TECNICO DEL SISTEMA AppMicole

Proyecto de grado:
DISENO, DESARROLLO Y DESPLIEGUE DE UN SISTEMA WEB PARA LA CARACTERIZACION Y DETECCION TEMPRANA DEL RIESGO DE DESERCION ESCOLAR MEDIANTE EL ANALISIS DE DATOS ACADEMICOS, SOCIOECONOMICOS Y CONTEXTUALES EN LA IED MONSENOR ALBERTO REYES FONSECA, GUAYABETAL - CUNDINAMARCA. 2026

Autores:
Juan Felipe Rojas Fernandez
Karol Gisell Camacho Garcia

Docente:
Ludwing Trujillo Hernandez

Girardot - 2026

---

## Tabla de contenido

1. Introduccion
2. Objetivo del manual
3. Alcance tecnico del sistema
4. Vision general de la solucion
5. Arquitectura de software
6. Estructura del proyecto
7. Stack tecnologico
8. Requisitos de instalacion
9. Configuracion del entorno
10. Base de datos y modelo de datos
11. Backend: diseno y modulos
12. Frontend: diseno y organizacion
13. Autenticacion y control de acceso
14. API REST disponible
15. Ejecucion local del sistema
16. Compilacion y despliegue
17. Pruebas, validacion y soporte
18. Seguridad tecnica
19. Mantenimiento operativo
20. Solucion de problemas frecuentes
21. Recomendaciones de evolucion

---

## 1. Introduccion

El presente documento corresponde al manual tecnico del sistema AppMicole. Su finalidad es describir la estructura interna de la aplicacion, sus componentes principales, la configuracion necesaria para ponerla en funcionamiento, el modelo de datos, los modulos funcionales implementados y las consideraciones tecnicas para despliegue, mantenimiento y evolucion.

Este documento complementa el manual de usuario y esta dirigido a perfiles tecnicos: desarrolladores, administradores de infraestructura, docentes investigadores con responsabilidad de soporte y evaluadores del proyecto.

---

## 2. Objetivo del manual

Los objetivos de este manual son:

- Documentar la arquitectura real del sistema implementado.
- Describir el funcionamiento tecnico del backend y del frontend.
- Indicar el procedimiento de instalacion, configuracion y puesta en marcha.
- Explicar el modelo de datos y las relaciones principales de la base de datos.
- Servir como referencia para mantenimiento, correccion de errores y futuras ampliaciones.

---

## 3. Alcance tecnico del sistema

AppMicole es una solucion web full stack compuesta por dos capas principales:

- Un backend API REST construido con NestJS y Prisma ORM sobre PostgreSQL.
- Un frontend multipagina construido con HTML, Bootstrap, JavaScript y Vite.

El sistema soporta los procesos de autenticacion, administracion de usuarios, instituciones, estudiantes, gestion academica, configuracion de riesgo, alertas, intervenciones, asistencias, cuestionarios y reportes.

No forman parte del alcance actual:

- Procesamiento offline.
- Integracion con sistemas academicos externos.
- Servicio de correo transaccional.
- orquestacion en nube o balanceo multiinstancia.

---

## 4. Vision general de la solucion

La solucion fue disenada para centralizar informacion institucional y detectar de forma temprana factores asociados al riesgo de desercion escolar. La operacion general del sistema sigue el siguiente flujo:

1. El usuario se autentica mediante correo y contrasena.
2. El frontend consume la API REST usando un token JWT.
3. El backend valida autenticacion, roles y datos de entrada.
4. Prisma accede a la base de datos PostgreSQL.
5. El sistema registra estudiantes, variables, asistencias, respuestas de cuestionarios e intervenciones.
6. A partir de la informacion acumulada se consultan alertas y reportes institucionales.

---

## 5. Arquitectura de software

### 5.1 Arquitectura general

El sistema sigue una arquitectura cliente-servidor con separacion de responsabilidades:

- Capa de presentacion: frontend HTML multipagina servido por Vite.
- Capa de aplicacion: backend NestJS con arquitectura modular.
- Capa de persistencia: PostgreSQL accedido mediante Prisma.

### 5.2 Diagrama logico

```text
Usuario
  |
  v
Frontend Web (Vite + HTML + JS)
  |
  v
API REST (NestJS)
  |
  v
Prisma ORM
  |
  v
PostgreSQL
```

### 5.3 Principios aplicados

- Modularidad por dominio de negocio.
- Separacion entre controladores, servicios y DTO.
- Validacion de entrada mediante pipes y class-validator.
- Autenticacion stateless con JWT.
- Persistencia tipada con Prisma ORM.
- CORS controlado en ambiente local.

---

## 6. Estructura del proyecto

La estructura principal del workspace es la siguiente:

```text
analisis_datos_appmicole/
|- backend/
|  |- prisma/
|  |  |- schema.prisma
|  |  |- seed.ts
|  |- src/
|  |  |- app.module.ts
|  |  |- main.ts
|  |  |- common/
|  |  |- modules/
|  |     |- academica/
|  |     |- alertas/
|  |     |- asistencias/
|  |     |- auth/
|  |     |- cuestionarios/
|  |     |- estudiantes/
|  |     |- instituciones/
|  |     |- intervenciones/
|  |     |- prisma/
|  |     |- reportes/
|  |     |- riesgo/
|  |     |- usuarios/
|  |- package.json
|  |- tsconfig.json
|
|- Frontend/
|  |- src/
|  |  |- index.html
|  |  |- landing.html
|  |  |- signin.html
|  |  |- signup.html
|  |  |- home.html
|  |  |- estudiantes.html
|  |  |- instituciones.html
|  |  |- alertas.html
|  |  |- intervenciones.html
|  |  |- usuarios.html
|  |  |- riesgo.html
|  |  |- reportes.html
|  |  |- asistencias.html
|  |  |- cuestionarios.html
|  |  |- js/
|  |  |  |- services/api.service.js
|  |  |- assets/
|  |- vite.config.js
|  |- package.json
|
|- README.md
|- QUICK_START.md
|- INTEGRATION_GUIDE.md
|- MANUAL_DE_USUARIO.md
```

---

## 7. Stack tecnologico

### 7.1 Backend

- Node.js 18 o superior
- NestJS 10
- TypeScript 5.3
- Prisma 5.22
- PostgreSQL
- JWT
- Passport
- bcrypt
- class-validator
- class-transformer

### 7.2 Frontend

- Vite 6.4
- HTML5
- Bootstrap 5.3
- JavaScript ES6+
- ApexCharts 5.3
- Sass

### 7.3 Herramientas auxiliares

- npm como gestor de paquetes
- Jest para pruebas del backend
- ESLint y Prettier para calidad de codigo
- Dockerfile y docker-compose como base de contenedorizacion del backend

---

## 8. Requisitos de instalacion

Para ejecutar el sistema localmente se requiere:

- Node.js 18+
- npm 8+
- PostgreSQL 12 o superior
- Acceso a terminal o PowerShell
- Navegador web actualizado

Requisitos sugeridos del equipo:

- Procesador de 2 nucleos o superior
- 8 GB de RAM
- 2 GB libres en disco para dependencias, cache y base de datos local

---

## 9. Configuracion del entorno

### 9.1 Variables de entorno del backend

El backend utiliza un archivo .env en la carpeta backend. Una configuracion base recomendada es:

```env
DATABASE_URL=postgresql://postgres:tu_password@localhost:5432/inapp_db
JWT_SECRET=tu_clave_super_secreta
JWT_EXPIRATION=7d
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3001,http://localhost:5173,http://localhost:3000
```

Observaciones:

- DATABASE_URL define la conexion a PostgreSQL.
- JWT_SECRET se usa para firmar los tokens de acceso.
- PORT define el puerto HTTP del backend.
- CORS_ORIGIN sirve de referencia documental, aunque el archivo main.ts configura una lista local permitida de origenes.

### 9.2 Configuracion del frontend

El frontend no depende de un archivo .env para la API en la implementacion actual. La URL base se resuelve desde Frontend/src/js/services/api.service.js:

- Desarrollo: http://localhost:3000/api/v1
- Produccion: https://api.appmicole.com/api/v1

### 9.3 Puertos de trabajo

- Backend NestJS: 3000
- Frontend Vite: 3001

El archivo Frontend/vite.config.js define explicitamente el puerto 3001, root en la carpeta src y una compilacion multipagina.

---

## 10. Base de datos y modelo de datos

### 10.1 Motor y acceso

La persistencia se implementa con PostgreSQL y Prisma ORM. El archivo central del modelo de datos es backend/prisma/schema.prisma.

### 10.2 Enumeraciones principales

El esquema define, entre otras, las siguientes enumeraciones:

- Rol: ADMINISTRADOR, DOCENTE, PSICOORIENTADOR
- TipoInstitucion: PUBLICA, PRIVADA
- Sexo: MASCULINO, FEMENINO, OTRO
- NivelRiesgoEnum: BAJO, MEDIO, ALTO, CRITICO
- TipoIntervencion: ACADEMICA, FAMILIAR, PSICOLOGICA, ECONOMICA, SOCIAL, CONVIVENCIA
- ResultadoIntervencion: PENDIENTE, EN_PROCESO, COMPLETADA, NO_COMPLETADA, CANCELADA

### 10.3 Entidades principales

Las entidades nucleares del sistema son:

- Institucion
- Usuario
- Acudiente
- Grado
- Curso
- AnioLectivo
- Estudiante
- ComponenteRiesgo
- VariableRiesgo
- ValorVariableEstudiante
- NivelRiesgo
- Alerta
- Intervencion
- Asistencia
- Pregunta
- RespuestaCuestionario

### 10.4 Relaciones principales

```text
Institucion 1 --- N Usuario
Institucion 1 --- N Estudiante
Institucion 1 --- N Grado
Grado 1 --- N Curso
Curso 1 --- N Estudiante
Estudiante 1 --- N Acudiente
Estudiante 1 --- N Alerta
Estudiante 1 --- N Intervencion
Estudiante 1 --- N Asistencia
Estudiante 1 --- N ValorVariableEstudiante
Estudiante 1 --- N RespuestaCuestionario
ComponenteRiesgo 1 --- N VariableRiesgo
ComponenteRiesgo 1 --- N Pregunta
VariableRiesgo 1 --- N ValorVariableEstudiante
VariableRiesgo 1 --- N Alerta
Pregunta 1 --- N RespuestaCuestionario
AnioLectivo 1 --- N Alertas/Intervenciones/Asistencias/Respuestas
```

### 10.5 Restricciones relevantes

- Usuario.email es unico.
- Estudiante.documento es unico y ademas existe restriccion compuesta con institucion.
- Asistencia tiene unicidad por estudianteId y fecha.
- RespuestaCuestionario tiene unicidad por preguntaId, estudianteId y anioLectivoId.
- ValorVariableEstudiante tiene unicidad por estudianteId, variableId y anioLectivoId.

### 10.6 Preparacion inicial de la base de datos

Desde la carpeta backend:

```bash
npm install
npx prisma db push
npx prisma db seed
```

Si se trabaja con cambios estructurales en el esquema, se recomienda posteriormente estandarizar con migraciones formales.

---

## 11. Backend: diseno y modulos

### 11.1 Punto de entrada

El backend se inicializa desde backend/src/main.ts con las siguientes configuraciones globales:

- Habilitacion de CORS para origenes locales definidos.
- ValidationPipe global con whitelist, forbidNonWhitelisted y transform.
- Prefijo global de rutas: api/v1.
- Puerto por defecto: 3000.

### 11.2 Modulo principal

El archivo backend/src/app.module.ts integra los modulos funcionales del sistema:

- PrismaModule
- AuthModule
- UsuariosModule
- InstitucionesModule
- EstudiantesModule
- AcademicaModule
- RiesgoModule
- AlertasModule
- IntervencionesModule
- ReportesModule
- AsistenciasModule
- CuestionariosModule

### 11.3 Patron interno por modulo

La organizacion tecnica del backend sigue, en general, esta estructura:

```text
modulo/
|- controllers/
|- services/
|- dto/
|- modulo.module.ts
```

Responsabilidades:

- Controller: expone endpoints HTTP.
- Service: concentra logica de negocio.
- DTO: valida datos de entrada y salida.
- Module: declara providers, imports y controllers.

### 11.4 Modulos funcionales

#### Auth

Responsabilidades:

- Login mediante correo y contrasena.
- Registro de nuevos usuarios.
- Generacion de JWT.
- Integracion con guards y roles.

Aspectos implementados:

- Verificacion de contrasena con bcrypt.
- Actualizacion de ultimo acceso.
- Signup con rol por defecto DOCENTE.
- Validacion de institucion al registrar usuarios nuevos.

#### Usuarios

Responsabilidades:

- CRUD de usuarios.
- Asociacion de usuarios a instituciones.
- Gestion de rol y estado activo.

#### Instituciones

Responsabilidades:

- Crear, consultar, actualizar y eliminar instituciones.
- Servir de entidad raiz para aislamiento funcional de informacion.

#### Estudiantes

Responsabilidades:

- CRUD de estudiantes.
- Gestion de acudientes.
- Asociacion con curso e institucion.

#### Academica

Responsabilidades:

- Gestion de grados.
- Gestion de cursos.
- Gestion de anos lectivos.

#### Riesgo

Responsabilidades:

- CRUD de componentes de riesgo.
- CRUD de variables de riesgo.
- Registro de valores por estudiante.
- Calculo de riesgo por estudiante y anio lectivo.

#### Alertas

Responsabilidades:

- Crear alertas.
- Consultar alertas activas.
- Consultar alertas por estudiante.
- Cerrar alertas.

#### Intervenciones

Responsabilidades:

- Registrar acciones de seguimiento.
- Consultar intervenciones por estudiante y por usuario.
- Actualizar resultado y observaciones.

#### Asistencias

Responsabilidades:

- Registrar asistencia por curso y fecha.
- Consultar asistencia puntual por curso.
- Consultar historial por curso o estudiante.
- Obtener resumen estadistico y fechas con registros.

#### Cuestionarios

Responsabilidades:

- Crear preguntas asociadas a componentes de riesgo.
- Registrar respuestas por estudiante y anio lectivo.
- Obtener analisis por curso.
- Identificar respuestas marcadas como riesgo.

El servicio actual ademas puede generar alertas a partir de resultados de cuestionario cuando un componente concentra respuestas de riesgo suficientes.

#### Reportes

Responsabilidades:

- Consolidar estadisticas generales.
- Distribucion por grado.
- Distribucion de alertas por nivel.
- Intervenciones por tipo.
- Componentes activos.
- Evolucion de alertas.
- Dashboard agregado.

---

## 12. Frontend: diseno y organizacion

### 12.1 Naturaleza del frontend

El frontend es una aplicacion web multipagina. Vite usa como root la carpeta Frontend/src y detecta automaticamente todos los archivos HTML bajo esa ruta para servirlos y compilarlos.

### 12.2 Archivos principales

- index.html: redirecciona a landing.html.
- landing.html: pagina de presentacion.
- signin.html: autenticacion.
- signup.html: registro.
- home.html: panel principal.
- estudiantes.html
- instituciones.html
- alertas.html
- intervenciones.html
- usuarios.html
- riesgo.html
- reportes.html
- asistencias.html
- cuestionarios.html

### 12.3 Servicio de integracion API

El archivo Frontend/src/js/services/api.service.js centraliza:

- Resolucion de baseURL segun entorno.
- Construccion de headers.
- Inclusion automatica del token Bearer.
- Manejo basico de respuestas JSON.
- Redireccion a signin.html cuando hay error 401.

### 12.4 Persistencia en cliente

El frontend usa localStorage para conservar:

- token
- user

Implicacion tecnica:

- La sesion es simple y funcional, pero no esta reforzada con refresh tokens ni almacenamiento HttpOnly.

### 12.5 Estilo y librerias visuales

El frontend utiliza principalmente:

- Bootstrap para layout y componentes.
- Bootstrap Icons.
- CSS embebido y assets propios.
- ApexCharts para visualizacion de datos en reportes.

---

## 13. Autenticacion y control de acceso

### 13.1 Mecanismo de autenticacion

El sistema usa JWT. El flujo es:

1. El usuario envia credenciales a POST /api/v1/auth/login.
2. El backend valida email, estado del usuario y contrasena.
3. Se emite un token con vigencia de 7 dias.
4. El frontend almacena el token y lo envia en Authorization: Bearer.

### 13.2 Contenido del token

El token se genera con informacion suficiente para controlar acceso por institucion y rol:

- id del usuario
- email
- rol
- institucionId

### 13.3 Guards y validacion de roles

La solucion implementa:

- JwtAuthGuard
- RolesGuard
- Decorador Roles

Los endpoints criticos restringen acceso segun rol. Ejemplos:

- ADMINISTRADOR: acceso total.
- PSICOORIENTADOR: gestion de riesgo, cuestionarios y alertas.
- DOCENTE: acceso operativo mas restringido.

---

## 14. API REST disponible

Todas las rutas estan bajo el prefijo global api/v1.

### 14.1 Autenticacion

```http
POST /api/v1/auth/login
POST /api/v1/auth/signup
```

### 14.2 Usuarios

```http
POST   /api/v1/usuarios
GET    /api/v1/usuarios
GET    /api/v1/usuarios/:id
PUT    /api/v1/usuarios/:id
DELETE /api/v1/usuarios/:id
```

### 14.3 Instituciones

```http
POST   /api/v1/instituciones
GET    /api/v1/instituciones
GET    /api/v1/instituciones/:id
PUT    /api/v1/instituciones/:id
DELETE /api/v1/instituciones/:id
```

### 14.4 Estudiantes y acudientes

```http
POST   /api/v1/estudiantes
GET    /api/v1/estudiantes
GET    /api/v1/estudiantes/:id
PUT    /api/v1/estudiantes/:id
DELETE /api/v1/estudiantes/:id
POST   /api/v1/estudiantes/:estudianteId/acudientes
GET    /api/v1/estudiantes/:estudianteId/acudientes
PUT    /api/v1/estudiantes/acudientes/:acudienteId
DELETE /api/v1/estudiantes/acudientes/:acudienteId
```

### 14.5 Academica

```http
POST /api/v1/academica/grados
GET  /api/v1/academica/grados
GET  /api/v1/academica/grados/:id
POST /api/v1/academica/cursos
GET  /api/v1/academica/cursos
GET  /api/v1/academica/cursos/:id
PUT  /api/v1/academica/cursos/:id
POST /api/v1/academica/anos-lectivos
GET  /api/v1/academica/anos-lectivos
GET  /api/v1/academica/anos-lectivos/activo
GET  /api/v1/academica/anos-lectivos/:id
PUT  /api/v1/academica/anos-lectivos/:id
```

### 14.6 Riesgo

```http
POST /api/v1/riesgo/componentes
GET  /api/v1/riesgo/componentes
GET  /api/v1/riesgo/componentes/:id
POST /api/v1/riesgo/variables
GET  /api/v1/riesgo/variables
GET  /api/v1/riesgo/componentes/:componenteId/variables
GET  /api/v1/riesgo/variables/:id
POST /api/v1/riesgo/valores
GET  /api/v1/riesgo/estudiantes/:estudianteId/valores/:anioLectivoId
GET  /api/v1/riesgo/estudiantes/:estudianteId/riesgo/:anioLectivoId
```

### 14.7 Alertas

```http
POST /api/v1/alertas
GET  /api/v1/alertas
GET  /api/v1/alertas/estudiante/:estudianteId
GET  /api/v1/alertas/:id
PUT  /api/v1/alertas/:id/cerrar
GET  /api/v1/alertas/estadisticas/resumen
```

### 14.8 Intervenciones

```http
POST /api/v1/intervenciones
GET  /api/v1/intervenciones
GET  /api/v1/intervenciones/estudiante/:estudianteId
GET  /api/v1/intervenciones/mi-registro
GET  /api/v1/intervenciones/:id
PUT  /api/v1/intervenciones/:id
PUT  /api/v1/intervenciones/:id/completar
GET  /api/v1/intervenciones/estadisticas/resumen
```

### 14.9 Asistencias

```http
POST /api/v1/asistencias/registro
GET  /api/v1/asistencias/curso/:cursoId
GET  /api/v1/asistencias/estudiante/:estudianteId
GET  /api/v1/asistencias/resumen/:cursoId
GET  /api/v1/asistencias/fechas/:cursoId
```

### 14.10 Cuestionarios

```http
POST   /api/v1/cuestionarios/preguntas
GET    /api/v1/cuestionarios/preguntas
GET    /api/v1/cuestionarios/preguntas/por-componente
PUT    /api/v1/cuestionarios/preguntas/:id
DELETE /api/v1/cuestionarios/preguntas/:id
POST   /api/v1/cuestionarios/respuestas
GET    /api/v1/cuestionarios/respuestas/estudiante/:estudianteId
GET    /api/v1/cuestionarios/analisis/curso/:cursoId
```

### 14.11 Reportes

```http
GET /api/v1/reportes/estadisticas
GET /api/v1/reportes/distribucion-grados
GET /api/v1/reportes/alertas
GET /api/v1/reportes/riesgo-critico
GET /api/v1/reportes/intervenciones
GET /api/v1/reportes/componentes-riesgo
GET /api/v1/reportes/evolucion-alertas
GET /api/v1/reportes/dashboard
```

---

## 15. Ejecucion local del sistema

### 15.1 Backend

```bash
cd backend
npm install
npm run start:dev
```

Resultado esperado:

- API disponible en http://localhost:3000/api/v1

### 15.2 Frontend

```bash
cd Frontend
npm install
npm run dev
```

Resultado esperado:

- Aplicacion disponible en http://localhost:3001

### 15.3 Orden recomendado de arranque

1. Iniciar PostgreSQL.
2. Ejecutar backend.
3. Ejecutar frontend.
4. Abrir el navegador en la URL del frontend.

---

## 16. Compilacion y despliegue

### 16.1 Compilacion del backend

```bash
cd backend
npm run build
npm run start:prod
```

### 16.2 Compilacion del frontend

```bash
cd Frontend
npm run build
```

La compilacion genera la carpeta dist fuera de src, segun vite.config.js.

### 16.3 Contenedorizacion

El repositorio incluye backend/Dockerfile y backend/docker-compose.yml como base para despliegues con contenedores. Antes de usar estos artefactos en produccion se recomienda revisar:

- Variables de entorno inyectadas.
- Persistencia y volumen de PostgreSQL.
- Red interna entre servicios.
- Exposicion de puertos y origenes CORS.

### 16.4 Recomendaciones de despliegue productivo

- Ejecutar PostgreSQL en instancia separada.
- Definir JWT_SECRET robusto y distinto por ambiente.
- Configurar dominio real para frontend y backend.
- Restringir CORS a origenes autorizados.
- Servir frontend mediante servidor estatico o reverse proxy.
- Ejecutar backend detras de Nginx o servicio equivalente.
- Habilitar backups automaticos de base de datos.

---

## 17. Pruebas, validacion y soporte

### 17.1 Scripts del backend

El package.json del backend incluye:

```bash
npm run test
npm run test:watch
npm run test:cov
npm run test:e2e
npm run lint
npm run format
```

### 17.2 Validaciones automaticas

El sistema valida:

- Tipos de datos.
- Propiedades no permitidas en DTO.
- Credenciales de usuario.
- Existencia de entidades relacionadas.
- Conflictos como email duplicado.
- Restricciones de institucion y rol.

### 17.3 Verificaciones minimas antes de liberar cambios

- Ejecutar lint del backend.
- Ejecutar pruebas del backend si existen para el modulo afectado.
- Probar login y consumo de API desde el frontend.
- Verificar sincronizacion del esquema Prisma.
- Revisar que no existan rutas o nombres de pagina desalineados.

---

## 18. Seguridad tecnica

### 18.1 Controles implementados

- Hash de contrasenas con bcrypt.
- JWT para autenticacion.
- Guards para proteccion de endpoints.
- Validacion de datos de entrada.
- Restriccion de origenes CORS en backend.

### 18.2 Riesgos conocidos de la implementacion actual

- El token se almacena en localStorage, lo que exige especial cuidado frente a XSS.
- No hay refresh token ni expiracion renovable por backend.
- No se observa rate limiting global en el backend.
- No se documenta auditoria persistente de acciones criticas.
- No se incluye gestion formal de secretos por vault o servicio externo.

### 18.3 Recomendaciones de endurecimiento

- Migrar manejo de sesion a cookies HttpOnly o esquema mixto mas seguro.
- Agregar helmet, throttling y logs de seguridad.
- Registrar eventos de login, error y cambios administrativos.
- Agregar validacion adicional por perfil institucional.
- Definir politica de rotacion de credenciales y backup.

---

## 19. Mantenimiento operativo

### 19.1 Tareas periodicas sugeridas

- Verificar disponibilidad del backend y conexion a la base de datos.
- Revisar integridad de datos en estudiantes, alertas e intervenciones.
- Ejecutar backup diario de PostgreSQL.
- Revisar espacio en disco y tamano de la base de datos.
- Actualizar dependencias del proyecto de manera controlada.

### 19.2 Procedimiento de actualizacion

1. Crear respaldo de la base de datos.
2. Respaldar archivo .env.
3. Actualizar dependencias y revisar breaking changes.
4. Validar el esquema Prisma.
5. Ejecutar pruebas.
6. Desplegar en ambiente de prueba.
7. Desplegar en produccion con ventana controlada.

### 19.3 Respaldo de base de datos

Ejemplo general con PostgreSQL:

```bash
pg_dump -U postgres -d inapp_db -F c -f appmicole.backup
```

Restauracion:

```bash
pg_restore -U postgres -d inapp_db --clean --if-exists appmicole.backup
```

---

## 20. Solucion de problemas frecuentes

### 20.1 El backend no inicia

Posibles causas:

- Node.js no instalado o version incompatible.
- Dependencias no instaladas.
- DATABASE_URL invalida.
- PostgreSQL apagado.

Revision sugerida:

```bash
node --version
npm install
npx prisma db push
npm run start:dev
```

### 20.2 El frontend carga pero no autentica

Posibles causas:

- Backend apagado.
- Error de CORS.
- URL base incorrecta en api.service.js.
- Token expirado o invalido.

Acciones:

- Confirmar que la API responde en localhost:3000.
- Revisar consola del navegador.
- Verificar encabezado Authorization.
- Limpiar localStorage y volver a iniciar sesion.

### 20.3 Prisma no sincroniza el esquema

Posibles causas:

- Conexion invalida con PostgreSQL.
- Base de datos inexistente.
- Usuario sin privilegios.

Accion:

```bash
npx prisma db push
```

Verificar previamente que la base de datos exista y que el usuario tenga permisos de lectura y escritura.

### 20.4 Los reportes no muestran datos

Posibles causas:

- No existen registros asociados a la institucion del usuario.
- No se ha ejecutado seed.
- El usuario no tiene token valido.
- Los datos no cumplen filtros o condiciones internas del reporte.

### 20.5 Las paginas del frontend no abren correctamente en build

Verificar:

- Uso de rutas relativas.
- Compilacion multipagina de Vite.
- Disponibilidad de assets en dist.
- Servidor estatico apuntando a la carpeta compilada correcta.

---

## 21. Recomendaciones de evolucion

Las siguientes mejoras tecnicas son coherentes con la arquitectura actual:

- Implementar Swagger u OpenAPI formal para documentacion viva de endpoints.
- Agregar migraciones Prisma versionadas.
- Incorporar refresh tokens y endurecimiento de sesion.
- Desacoplar configuracion de API del frontend mediante variables de entorno.
- Agregar pruebas E2E reales de flujos institucionales.
- Introducir observabilidad: logs estructurados, metricas y trazas.
- Incorporar exportacion avanzada de reportes en PDF y CSV desde backend.
- Integrar un motor mas completo de calculo de riesgo con trazabilidad historica.

---

## Conclusion

AppMicole cuenta con una base tecnica clara y modular para soportar la caracterizacion de estudiantes y la deteccion temprana de riesgo de desercion escolar. Su arquitectura actual permite operacion local, mantenimiento comprensible y crecimiento incremental, siempre que se fortalezcan aspectos de seguridad, despliegue y automatizacion de pruebas en siguientes iteraciones.

---

Manual tecnico version 1.0.0 - AppMicole
Universidad Piloto de Colombia SAM - Facultad de Ingenieria de Sistemas
Girardot, 2026