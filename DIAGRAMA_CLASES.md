# Diagrama de Clases - Sistema de Prevención de Deserción Escolar

## 📋 Índice
1. [Modelos/Entidades](#modelosentidades)
2. [Servicios](#servicios)
3. [Controladores](#controladores)
4. [DTOs](#dtos)
5. [Relaciones](#relaciones)
6. [Multiplicidades](#multiplicidades)

---

## Modelos/Entidades

### 1. **INSTITUCION** 
**Responsabilidad Principal:** Representar una institución educativa y gestionar sus datos centrales.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `nombre: String` - Nombre único de la institución
- `codigoDane: String` - Código DANE (opcional)
- `tipo: TipoInstitucion` - PUBLICA o PRIVADA
- `direccion: String` - Dirección física (opcional)
- `telefono: String` - Teléfono de contacto (opcional)
- `activa: Boolean` - Estado de la institución (default: true)
- `fechaCreacion: DateTime` - Fecha de registro
- `fechaActualizacion: DateTime` - Fecha de última actualización

**Métodos Principales:**
- `obtenerUsuarios(): Usuario[]` - Obtener todos los usuarios
- `obtenerEstudiantes(): Estudiante[]` - Obtener todos los estudiantes
- `obtenerComponentesRiesgo(): ComponenteRiesgo[]` - Obtener componentes configurados

**Relaciones:**
- 1 Institucion → * Usuario (gestiona)
- 1 Institucion → * Estudiante (alberga)
- 1 Institucion → * Grado (define)
- 1 Institucion → * Curso (contiene)
- 1 Institucion → * ComponenteRiesgo (configura)

---

### 2. **USUARIO**
**Responsabilidad Principal:** Gestionar los accesos y permisos de usuarios del sistema.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `nombre: String` - Nombre del usuario
- `apellido: String` - Apellido del usuario
- `email: String` - Email único
- `password: String` - Contraseña encriptada
- `rol: Rol` - ADMINISTRADOR, DOCENTE, PSICOORIENTADOR
- `activo: Boolean` - Estado del usuario (default: true)
- `institucionId: String` - FK a Institucion
- `fechaCreacion: DateTime` - Fecha de registro
- `fechaActualizacion: DateTime` - Fecha de última actualización
- `ultimoAcceso: DateTime` - Fecha del último login

**Métodos Principales:**
- `obtenerPerfil(): UserProfile` - Obtener datos del perfil
- `desactivar(): void` - Desactivar cuenta de usuario
- `validarPermisos(accion): Boolean` - Validar si tiene permiso

**Relaciones:**
- * Usuario ← 1 Institucion (belongs to)
- 1 Usuario → * ValorVariableEstudiante (registra)
- 1 Usuario → * Intervencion (realiza)
- 1 Usuario → * Asistencia (registra)
- 1 Usuario → * RespuestaCuestionario (supervisa)

---

### 3. **ESTUDIANTE**
**Responsabilidad Principal:** Representar estudiantes y centralizar su información académica y de riesgo.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `nombre: String` - Nombre del estudiante
- `apellido: String` - Apellido del estudiante
- `documento: String` - Documento de identidad (único por institución)
- `fechaNacimiento: DateTime` - Fecha de nacimiento
- `sexo: Sexo` - MASCULINO, FEMENINO, OTRO
- `cursoId: String` - FK a Curso
- `institucionId: String` - FK a Institucion
- `activo: Boolean` - Estado activo (default: true)
- `fechaMatricula: DateTime` - Fecha de inscripción
- `fechaActualizacion: DateTime` - Fecha de última actualización

**Métodos Principales:**
- `obtenerRiesgo(): NivelRiesgo` - Calcular nivel de riesgo actual
- `generarReporte(): Reporte` - Generar reporte académico
- `obtenerHistorialAlertas(): Alerta[]` - Ver alertas históricas
- `calcularPromedio(): Float` - Calcular promedio de desempeño

**Relaciones:**
- * Estudiante ← 1 Institucion (belongs to)
- * Estudiante ← 1 Curso (belongs to)
- 1 Estudiante → * Acudiente (tiene)
- 1 Estudiante → * ValorVariableEstudiante (obtiene)
- 1 Estudiante → * Alerta (genera)
- 1 Estudiante → * Intervencion (recibe)
- 1 Estudiante → * Asistencia (registra)
- 1 Estudiante → * RespuestaCuestionario (responde)

---

### 4. **ACUDIENTE**
**Responsabilidad Principal:** Gestionar la información de acu dientes/responsables de estudiantes.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `nombre: String` - Nombre del acudiente
- `apellido: String` - Apellido (opcional)
- `telefono: String` - Teléfono de contacto (opcional)
- `email: String` - Email de contacto (opcional)
- `parentesco: String` - Relación: Padre, Madre, Abuelo, Tío, etc.
- `direccion: String` - Dirección (opcional)
- `activo: Boolean` - Estado activo (default: true)
- `estudianteId: String` - FK a Estudiante
- `fechaCreacion: DateTime` - Fecha de registro
- `fechaActualizacion: DateTime` - Fecha de última actualización

**Métodos Principales:**
- `contactar(): void` - Registrar intento de contact o
- `actualizar(): void` - Actualizar información
- `desactivar(): void` - Desactivar acudiente

---

### 5. **GRADO**
**Responsabilidad Principal:** Representar los grados escolares (1° a 11°) de una institución.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `numero: Int` - Número de grado (1-11)
- `nombreGrado: String` - Nombre descriptivo (ej: "Primero", "Segundo")
- `institucionId: String` - FK a Institucion
- `fechaCreacion: DateTime` - Fecha de registro

**Métodos Principales:**
- `obtenerCursos(): Curso[]` - Obtener todos los cursos de este grado
- `obtenerEstudiantes(): Estudiante[]` - Obtener todos los estudiantes
- `calcularEstadisticas(): Estadisticas` - Calcular métricas del grado

---

### 6. **CURSO**
**Responsabilidad Principal:** Gestionar cursos específicos dentro de grados.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `nombre: String` - Nombre del curso (ej: "6A", "6B")
- `gradoId: String` - FK a Grado
- `institucionId: String` - FK a Institucion
- `fechaCreacion: DateTime` - Fecha de creación

**Métodos Principales:**
- `obtenerEstudiantes(): Estudiante[]` - Obtener estudiantes del curso
- `registrarAsistencia(fecha): void` - Registrar asistencia por fecha
- `obtenerRiesgoPromedio(): Float` - Calcular riesgo promedio del curso
- `generarRerorte(): Reporte` - Generar análisis del curso

**Relaciones:**
- * Curso ← 1 Grado
- * Curso ← 1 Institucion
- 1 Curso → * Estudiante (contiene)
- 1 Curso → * Asistencia (registra)

---

### 7. **ANIOLECTIVO**
**Responsabilidad Principal:** Definir períodos escolares y agrupar datos académicos.

**Atributos:**
- `id: String` - Identificador único (CUID)
- `ano: Int` - Año lectivo (ej: 2024)
- `fechaInicio: DateTime` - Fecha de inicio del año lectivo
- `fechaFin: DateTime` - Fecha de cierre
- `activo: Boolean` - Año activo (default: true)
- `institucionId: String` - FK a Institucion
- `fechaCreacion: DateTime` - Fecha de registro

**Métodos Principales:**
- `validarFecha(fecha): Boolean` - Verificar si fecha está dentro del período
- `calcularDias(): Int` - Calcular días lectivos
- `obtenerEstadisticas(): Estadisticas` - Obtener datos del año

---

## Entidades de Riesgo

### 8. **COMPONENTERIESGO**
**Responsabilidad Principal:** Agrupar variables de riesgo por categoría o tema.

**Atributos:**
- `id: String` - Identificador único
- `nombre: String` - Nombre del componente (ej: "Asistencia", "Familiar")
- `descripcion: String` - Descripción detallada (opcional)
- `institucionId: String` - FK a Institucion
- `fechaCreacion: DateTime` - Fecha de creación

**Métodos Principales:**
- `obtenerVariables(): VariableRiesgo[]` - Obtener todas las variables
- `calcularPuntaje(): Float` - Calcular puntaje del componente
- `obtenerRiesgo(): NivelRiesgo` - Determinar nivel de riesgo

**Relaciones:**
- 1 ComponenteRiesgo → * VariableRiesgo (contiene)
- 1 ComponenteRiesgo → * Pregunta (asocia)
- * ComponenteRiesgo ← 1 Institucion

---

### 9. **VARIABLERIESGO**
**Responsabilidad Principal:** Definir indicadores de riesgo específicos de deserción.

**Atributos:**
- `id: String` - Identificador único
- `nombre: String` - Nombre de la variable (ej: "Ausencias", "Notas Bajas")
- `descripcion: String` - Descripción (opcional)
- `peso: Float` - Peso para cálculo (default: 1.0)
- `activa: Boolean` - Variable activa (default: true)
- `componenteId: String` - FK a ComponenteRiesgo
- `institucionId: String` - FK a Institucion

**Métodos Principales:**
- `obtenerValores(): ValorVariableEstudiante[]` - Obtener histórico
- `calcularPromedio(): Float` - Promedio de valores
- `evaluarRiesgo(valor): NivelRiesgo` - Clasificar riesgo del valor

---

### 10. **VALORVARIABLEESTUDIANTE**
**Responsabilidad Principal:** Registrar mediciones de variables de riesgo por estudiante.

**Atributos:**
- `id: String` - Identificador único
- `valor: Float` - Valor numérico (0-100)
- `observaciones: String` - Notas adicionales (opcional)
- `estudianteId: String` - FK a Estudiante
- `variableId: String` - FK a VariableRiesgo
- `anioLectivoId: String` - FK a AnioLectivo
- `registradoPorId: String` - FK a Usuario (quien registró)
- `fechaRegistro: DateTime` - Fecha de registro
- `fechaActualizacion: DateTime` - Fecha de actualización

**Métodos Principales:**
- `calcularPromedio(): Float` - Promedio histórico
- `compararConPromedio(): Float` - Diferencia respecto a promedio
- `generarAlerta(): Alerta` - Crear alerta si supera umbral

---

### 11. **NIVELRIESGO**
**Responsabilidad Principal:** Definir clasificaciones y rangos de riesgo.

**Atributos:**
- `id: String` - Identificador único
- `nombre: NivelRiesgoEnum` - BAJO, MEDIO, ALTO, CRITICO (único)
- `puntajeMinimo: Float` - Puntaje mínimo del rango
- `puntajeMaximo: Float` - Puntaje máximo del rango
- `color: String` - Color para visualización (ej: #FF0000)
- `descripcion: String` - Descripción del nivel (opcional)

**Métodos Principales:**
- `validarRango(puntaje): Boolean` - Verificar si puntaje encaja
- `obtenerDescripcion(): String` - Descripción del nivel
- `obtenerAlertasActivas(): Alerta[]` - Alertas con este nivel

---

## Alertas e Intervenciones

### 12. **ALERTA**
**Responsabilidad Principal:** Registrar y gestionar alertas de riesgo de deserción.

**Atributos:**
- `id: String` - Identificador único
- `descripcion: String` - Descripción del problema
- `activa: Boolean` - Alerta activa (default: true)
- `estudianteId: String` - FK a Estudiante
- `variableId: String` - FK a VariableRiesgo
- `nivelRiesgoId: String` - FK a NivelRiesgo
- `anioLectivoId: String` - FK a AnioLectivo
- `fechaCreacion: DateTime` - Fecha de creación
- `fechaCierre: DateTime` - Fecha de cierre (opcional)

**Métodos Principales:**
- `cerrarAlerta(): void` - Marcar como resuelta
- `obtenerDetalles(): AlertaDetalles` - Información completa
- `obtenerIntervenciones(): Intervencion[]` - Intervenciones asociadas
- `calcularDiasAbierta(): Int` - Días sin resolver

**Relaciones:**
- * Alerta ← 1 Estudiante
- * Alerta ← 1 VariableRiesgo
- * Alerta ← 1 NivelRiesgo

---

### 13. **INTERVENCION**
**Responsabilidad Principal:** Registrar acciones de prevención y seguimiento.

**Atributos:**
- `id: String` - Identificador único
- `descripcion: String` - Qué se realizó
- `tipo: TipoIntervencion` - ACADEMICA, FAMILIAR, PSICOLOGICA, ECONOMICA, SOCIAL, CONVIVENCIA
- `resultado: ResultadoIntervencion` - PENDIENTE, EN_PROCESO, COMPLETADA, NO_COMPLETADA, CANCELADA
- `observaciones: String` - Notas del responsable (opcional)
- `estudianteId: String` - FK a Estudiante
- `usuarioId: String` - FK a Usuario (responsable)
- `anioLectivoId: String` - FK a AnioLectivo
- `fechaCreacion: DateTime` - Fecha de registro
- `fechaActualizacion: DateTime` - Fecha de última actualización

**Métodos Principales:**
- `actualizarResultado(nuevoResultado): void` - Cambiar estado
- `obtenerEstado(): String` - Estado actual con descripción
- `calcularDiasActividad(): Int` - Días de la intervención
- `obtenerResponsable(): Usuario` - Usuario a cargo

---

### 14. **ASISTENCIA**
**Responsabilidad Principal:** Registrar y controlar asistencia diaria de estudiantes.

**Atributos:**
- `id: String` - Identificador único
- `fecha: DateTime` - Fecha de la asistencia
- `presente: Boolean` - Presente o ausente (default: true)
- `observaciones: String` - Motivo o notas (opcional)
- `estudianteId: String` - FK a Estudiante
- `cursoId: String` - FK a Curso
- `registradoPorId: String` - FK a Usuario
- `anioLectivoId: String` - FK a AnioLectivo
- `fechaCreacion: DateTime` - Fecha de registro
- `fechaActualizacion: DateTime` - Fecha de actualización

**Métodos Principales:**
- `marcarPresente(): void` - Registrar asistencia
- `marcarAusente(motivo): void` - Registrar ausencia
- `generarAlertaAusencias(): void` - Crear alerta si supera umbral (3 ausencias)
- `obtenerPorcentajeAsistencia(): Float` - Calcular porcentaje

**Relaciones:**
- * Asistencia ← 1 Estudiante
- * Asistencia ← 1 Curso
- * Asistencia ← 1 Usuario
- * Asistencia ← 1 AnioLectivo

---

## Cuestionarios

### 15. **PREGUNTA**
**Responsabilidad Principal:** Definir preguntas de diagnóstico de riesgo.

**Atributos:**
- `id: String` - Identificador único
- `texto: String` - Enunciado de la pregunta
- `opciones: String[]` - Opciones de respuesta (ej: ["Nunca","A veces","Siempre"])
- `opcionesRiesgo: String[]` - Subconjunto que indica riesgo
- `activa: Boolean` - Pregunta disponible (default: true)
- `orden: Int` - Posición en cuestionario
- `componenteId: String` - FK a ComponenteRiesgo
- `institucionId: String` - FK a Institucion
- `fechaCreacion: DateTime` - Fecha de creación
- `fechaActualizacion: DateTime` - Última actualización

**Métodos Principales:**
- `validarOpciones(respuesta): Boolean` - Verificar opciones válidas
- `obtenerRespuestas(): RespuestaCuestionario[]` - Obtener todas las respuestas
- `indicaRiesgo(respuesta): Boolean` - Si la respuesta indica riesgo
- `calcularPuntaje(): Float` - Puntaje de la pregunta

---

### 16. **RESPUESTACUESTIONARIO**
**Responsabilidad Principal:** Registrar respuestas de estudiantes a cuestionarios.

**Atributos:**
- `id: String` - Identificador único
- `respuesta: String` - Opción elegida
- `preguntaId: String` - FK a Pregunta
- `estudianteId: String` - FK a Estudiante
- `anioLectivoId: String` - FK a AnioLectivo
- `registradoPorId: String` - FK a Usuario (supervisor)
- `fechaCreacion: DateTime` - Fecha de respuesta

**Métodos Principales:**
- `validarRespuesta(): Boolean` - Verificar que sea válida
- `asignarPuntaje(): Float` - Calcular puntaje
- `indicaRiesgo(): Boolean` - Si la respuesta indica riesgo

---

## Servicios

### 17. **ESTUDIANTESSERVICE**
**Responsabilidad Principal:** Orquestar operaciones CRUD de estudiantes y acudientes.

**Atributos:**
- `prismaService: PrismaService` - Acceso a base de datos

**Métodos Principales:**
```typescript
+ crearEstudiante(dto, institucionId): Estudiante
+ obtenerTodos(institucionId?): Estudiante[]
+ obtenerPorId(id): Estudiante
+ actualizarEstudiante(id, dto): Estudiante
+ eliminarEstudiante(id): void
+ obtenerPorCurso(cursoId): Estudiante[]
+ crearAcudiente(estudianteId, dto): Acudiente
+ obtenerAcudientes(estudianteId): Acudiente[]
+ actualizarAcudiente(id, dto): Acudiente
```

**Responsabilidades:**
- Validar datos de entrada
- Verificar unicidad de documento por institución
- Gestionar relaciones con cursos
- Manejo de excepciones (ConflictException, NotFoundException)

---

### 18. **RIESGOSERVICE**
**Responsabilidad Principal:** Gestionar componentes, variables y cálculos de riesgo.

**Atributos:**
- `prismaService: PrismaService` - Acceso a BD

**Métodos Principales:**
```typescript
+ crearComponente(dto, institucionId): ComponenteRiesgo
+ obtenerComponentes(institucionId): ComponenteRiesgo[]
+ obtenerComponentePorId(id): ComponenteRiesgo
+ crearVariable(dto, institucionId): VariableRiesgo
+ obtenerVariables(institucionId): VariableRiesgo[]
+ obtenerVariablePorId(id): VariableRiesgo
+ registrarValor(dto): ValorVariableEstudiante
+ calcularRiesgoEstudiante(estudianteId, anioLectivoId): Float
+ obtenerNivelesRiesgo(): NivelRiesgo[]
```

**Responsabilidades:**
- Configuración de variables de riesgo
- Cálculo de puntajes de riesgo
- Validación de pesos y rangos
- Determinación de niveles de riesgo

---

### 19. **ALERTASSERVICE**
**Responsabilidad Principal:** Crear y gestionar alertas de riesgo.

**Atributos:**
- `prismaService: PrismaService`

**Métodos Principales:**
```typescript
+ crearAlerta(dto): Alerta
+ obtenerAlertas(institucionId): Alerta[]
+ obtenerAlertasActivas(institucionId): Alerta[]
+ obtenerAlertasPorEstudiante(estudianteId): Alerta[]
+ cerrarAlerta(id): void
+ generarAlertasAutomaticas(anioLectivoId): void
+ obtenerEstadisticas(): Estadisticas
```

**Responsabilidades:**
- Validar existencia de estudiante, variable y nivel
- Crear alertas cuando se supera umbral
- Gestionar ciclo de vida de alertas

---

### 20. **INTERVENCIONESSERVICE**
**Responsabilidad Principal:** Registrar y dar seguimiento a intervenciones.

**Atributos:**
- `prismaService: PrismaService`

**Métodos Principales:**
```typescript
+ crearIntervencion(dto, usuarioId): Intervencion
+ obtenerIntervenciones(institucionId): Intervencion[]
+ obtenerIntervencionPorId(id): Intervencion
+ actualizarIntervencion(id, dto): Intervencion
+ cambiarResultado(id, nuevoResultado): void
+ obtenerIntervencionesEstudiante(estudianteId): Intervencion[]
+ obtenerEstadisticas(): Estadisticas
```

**Responsabilidades:**
- Validar estudiante y año lectivo
- Registrar usuario responsable
- Cambiar estados de intervención

---

### 21. **AUTHSERVICE**
**Responsabilidad Principal:** Autenticación y autorización de usuarios.

**Atributos:**
- `prismaService: PrismaService`
- `jwtService: JwtTokenService`

**Métodos Principales:**
```typescript
+ login(loginDto): AuthResponse
+ signup(signupDto): Usuario
+ encriptarPassword(password): String
+ validarCredenciales(email, password): Boolean
+ generarToken(usuarioId, email, rol, institucionId): String
+ validarToken(token): TokenPayload
+ renovarToken(token): String
```

**Responsabilidades:**
- Validación de credenciales
- Encriptación con bcrypt
- Generación de tokens JWT
- Control de acceso

---

### 22. **USUARIOSSERVICE**
**Responsabilidad Principal:** Gestión completa de usuarios del sistema.

**Atributos:**
- `prismaService: PrismaService`
- `authService: AuthService`

**Métodos Principales:**
```typescript
+ crear(dto, institucionId): Usuario
+ obtenerTodos(institucionId): Usuario[]
+ obtenerPorId(id): Usuario
+ actualizar(id, dto): Usuario
+ cambiarPassword(id, passwordActual, passwordNueva): void
+ desactivar(id): void
+ reactivar(id): void
+ formatoSalidaUsuario(usuario): UserProfile
```

---

### 23. **ASISTENCIASSERVICE**
**Responsabilidad Principal:** Registrar y analizar asistencia estudiantil.

**Atributos:**
- `prisma: PrismaService`

**Métodos Principales:**
```typescript
+ registrarAsistenciaCurso(dto, registradoPorId): RegistroAsistencia
+ obtenerAsistenciaCurso(cursoId, fecha): Asistencia[]
+ obtenerHistorialEstudiante(estudianteId): Asistencia[]
+ obtenerHistorialCurso(cursoId, anioLectivoId?): Asistencia[]
+ verificarYGenerarAlerta(estudianteId, anioLectivoId): void
+ obtenerReporteAsistencia(institucionId): Reporte
```

**Responsabilidades:**
- Registrar asistencia masiva por curso
- Generar alertas automáticas por ausencias
- Calcular estadísticas

---

### 24. **CUESTIONARIOSSERVICE**
**Responsabilidad Principal:** Gestionar preguntas y respuestas de cuestionarios.

**Atributos:**
- `prisma: PrismaService`

**Métodos Principales:**
```typescript
+ crearPregunta(dto, institucionId): Pregunta
+ obtenerPreguntas(institucionId, componenteId?): Pregunta[]
+ obtenerPreguntasPorComponente(institucionId): Componente[]
+ actualizarPregunta(id, dto, institucionId): Pregunta
+ eliminarPregunta(id, institucionId): void
+ registrarRespuestas(dto, registradoPorId): RespuestaCuestionario[]
+ obtenerRespuestasEstudiante(estudianteId, anioLectivoId): RespuestaCuestionario[]
+ analizarRespuestas(estudianteId): Analisis
```

---

### 25. **PRISMASERVICE**
**Responsabilidad Principal:** Abstracción y conexión con base de datos PostgreSQL.

**Atributos:**
- `prismaClient: PrismaClient` - Cliente de Prisma
- Servicios específicos por entidad (usuario, estudiante, etc.)

**Métodos Principales:**
```typescript
+ conectar(): void
+ desconectar(): void
+ obtenerUsuario(id): Usuario
+ crearEstudiante(data): Estudiante
+ [Métodos para todas las entidades]
```

---

## Controladores

### 26. **ESTUDIANTESCONTROLLER**
**Responsabilidad Principal:** Manejar solicitudes HTTP para operaciones de estudiantes.

**Métodos Principales:**
```typescript
@Post()
+ crearEstudiante(dto, request): Estudiante

@Get()
+ obtenerTodos(request, institucionId?, cursoId?): Estudiante[]

@Get(':id')
+ obtenerUno(id, request): Estudiante

@Put(':id')
+ actualizarEstudiante(id, dto, request): Estudiante

@Delete(':id')
+ eliminarEstudiante(id, request): void

@Post(':id/acudientes')
+ crearAcudiente(id, dto, request): Acudiente

@Get(':id/acudientes')
+ obtenerAcudientes(id): Acudiente[]
```

**Decoradores:**
- `@UseGuards(JwtAuthGuard, RolesGuard)` - Requiere autenticación
- `@Roles('ADMINISTRADOR')` - Solo administradores

---

### 27. **AUTHCONTROLLER**
**Responsabilidad Principal:** Manejar autenticación y registro.

**Métodos Principales:**
```typescript
@Post('login')
+ login(loginDto): AuthResponse

@Post('signup')
+ signup(signupDto): Usuario
```

---

### 28. **ALERTASCONTROLLER**
**Responsabilidad Principal:** Manejar operaciones sobre alertas.

**Métodos Principales:**
```typescript
@Post()
+ crearAlerta(dto): Alerta

@Get()
+ obtenerAlertas(request): Alerta[]

@Get(':id')
+ obtenerAlerta(id): Alerta

@Put(':id/cerrar')
+ cerrarAlerta(id): void
```

---

### 29. **INTERVENCIONESCONTROLLER**
**Responsabilidad Principal:** Manejar operaciones sobre intervenciones.

**Métodos Principales:**
```typescript
@Post()
+ crearIntervencion(dto, request): Intervencion

@Get()
+ obtenerIntervenciones(request): Intervencion[]

@Get(':id')
+ obtenerIntervencion(id): Intervencion

@Put(':id')
+ actualizarIntervencion(id, dto): Intervencion
```

---

## DTOs (Data Transfer Objects)

### 30. **LOGINDTO**
```typescript
class LoginDto {
  + email: String           (validación: @IsEmail)
  + password: String        (validación: @MinLength(6))
}
```

---

### 31. **CREATEESTUDIANTEDTO**
```typescript
class CreateEstudianteDto {
  + nombre: String          (requerido)
  + apellido: String        (requerido)
  + documento: String       (requerido)
  + fechaNacimiento: String (validación: @IsDateString)
  + sexo: Sexo              (validación: @IsEnum)
  + cursoId: String         (requerido)
  + institucionId?: String  (opcional)
}
```

---

### 32. **CREATEUSUARIODTO**
```typescript
class CreateUsuarioDto {
  + nombre: String          (requerido)
  + apellido: String        (requerido)
  + email: String           (validación: @IsEmail)
  + password: String        (validación: @MinLength(6))
  + rol: Rol                (validación: @IsEnum)
}
```

---

## Relaciones y Multiplicidades

### Matriz de Relaciones

| Desde | Hacia | Tipo | Multiplicidad | Descripción |
|-------|-------|------|---------------|------------|
| Institucion | Usuario | One-to-Many | 1 → * | Una institución tiene muchos usuarios |
| Institucion | Estudiante | One-to-Many | 1 → * | Una institución alberga muchos estudiantes |
| Institucion | Grado | One-to-Many | 1 → * | Una institución define muchos grados |
| Institucion | Curso | One-to-Many | 1 → * | Una institución contiene muchos cursos |
| Institucion | ComponenteRiesgo | One-to-Many | 1 → * | Una institución configura múltiples componentes |
| Grado | Curso | One-to-Many | 1 → * | Un grado agrupa varios cursos |
| Curso | Estudiante | One-to-Many | 1 → * | Un curso contiene múltiples estudiantes |
| Estudiante | Acudiente | One-to-Many | 1 → * | Un estudiante puede tener varios acudientes |
| Estudiante | Alerta | One-to-Many | 1 → * | Un estudiante puede generar múltiples alertas |
| Estudiante | Intervencion | One-to-Many | 1 → * | Un estudiante recibe múltiples intervenciones |
| Usuario | Intervencion | One-to-Many | 1 → * | Un usuario realiza múltiples intervenciones |
| Usuario | Asistencia | One-to-Many | 1 → * | Un usuario registra múltiples asistencias |
| Usuario | RespuestaCuestionario | One-to-Many | 1 → * | Un usuario supervisa múltiples respuestas |
| ComponenteRiesgo | VariableRiesgo | One-to-Many | 1 → * | Un componente contiene múltiples variables |
| ComponenteRiesgo | Pregunta | One-to-Many | 1 → * | Un componente tiene múltiples preguntas |
| VariableRiesgo | ValorVariableEstudiante | One-to-Many | 1 → * | Una variable tiene múltiples registros |
| VariableRiesgo | Alerta | One-to-Many | 1 → * | Una variable puede generar múltiples alertas |
| NivelRiesgo | Alerta | One-to-Many | 1 → * | Un nivel de riesgo clasifica múltiples alertas |
| Pregunta | RespuestaCuestionario | One-to-Many | 1 → * | Una pregunta tiene múltiples respuestas |
| AnioLectivo | ValorVariableEstudiante | One-to-Many | 1 → * | Un año agrupa múltiples valores |
| AnioLectivo | Alerta | One-to-Many | 1 → * | Un año agrupa múltiples alertas |
| AnioLectivo | Intervencion | One-to-Many | 1 → * | Un año agrupa múltiples intervenciones |

---

## Enumeraciones

### Rol
```typescript
enum Rol {
  ADMINISTRADOR,      // Coordinador de convivencia - acceso completo
  DOCENTE,           // Profesor - gestión académica
  PSICOORIENTADOR    // Orientador escolar - seguimiento individual
}
```

### Sexo
```typescript
enum Sexo {
  MASCULINO,
  FEMENINO,
  OTRO
}
```

### NivelRiesgoEnum
```typescript
enum NivelRiesgoEnum {
  BAJO,      // 0-25 puntos
  MEDIO,     // 26-50 puntos
  ALTO,      // 51-75 puntos
  CRITICO    // 76-100 puntos
}
```

### TipoIntervencion
```typescript
enum TipoIntervencion {
  ACADEMICA,      // Refuerzos académicos
  FAMILIAR,       // Seguimiento familiar
  PSICOLOGICA,    // Apoyo psicológico
  ECONOMICA,      // Ayudas económicas
  SOCIAL,         // Apoyo social
  CONVIVENCIA     // Mediación y convivencia
}
```

### ResultadoIntervencion
```typescript
enum ResultadoIntervencion {
  PENDIENTE,    // No iniciada
  EN_PROCESO,   // En desarrollo
  COMPLETADA,   // Finalizada exitosa
  NO_COMPLETADA, // No se completó
  CANCELADA     // Cancelada
}
```

---

## Patrón de Arquitectura

El proyecto implementa una **arquitectura modular por característica** con NestJS:

```
backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── dto/
│   │   │   ├── guards/
│   │   │   └── strategies/
│   │   ├── estudiantes/
│   │   ├── riesgo/
│   │   ├── alertas/
│   │   ├── intervenciones/
│   │   ├── asistencias/
│   │   ├── cuestionarios/
│   │   ├── usuarios/
│   │   ├── instituciones/
│   │   ├── academica/
│   │   ├── reportes/
│   │   └── prisma/
│   ├── common/
│   │   ├── exceptions/
│   │   └── filters/
│   ├── types/
│   └── app.module.ts
```

### Patrones Implementados

1. **Dependency Injection** - Usando @Injectable() de NestJS
2. **Guard Pattern** - JwtAuthGuard y RolesGuard para autorización
3. **DTO Pattern** - Validación y transformación de datos
4. **Service Layer** - Lógica de negocio centralizada
5. **Custom Exceptions** - Manejo de errores específicos
6. **Prisma ORM** - Abstracción de base de datos

---

**Diagrama generado:** 12 de abril de 2026
**Tecnologías:** TypeScript, NestJS, Prisma, PostgreSQL
