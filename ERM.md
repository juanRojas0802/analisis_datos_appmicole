# Modelo Entidad-Relación (ERM)
## Sistema de Prevención de Deserción Escolar - AppMicole

Documento que describe la estructura y relaciones de la base de datos del sistema.

---

## 📊 Diagrama del ERM

```mermaid
erDiagram
    INSTITUCION ||--o{ USUARIO : tiene
    INSTITUCION ||--o{ ESTUDIANTE : matricula
    INSTITUCION ||--o{ GRADO : organiza
    INSTITUCION ||--o{ ANIO_LECTIVO : planifica
    INSTITUCION ||--o{ COMPONENTE_RIESGO : define
    INSTITUCION ||--o{ VARIABLE_RIESGO : define
    
    GRADO ||--o{ CURSO : contiene
    CURSO ||--o{ ESTUDIANTE : matricula
    
    USUARIO ||--o{ VALOR_VARIABLE : registra
    USUARIO ||--o{ INTERVENCION : realiza
    
    ESTUDIANTE ||--o{ ACUDIENTE : tiene
    ESTUDIANTE ||--o{ VALOR_VARIABLE : posee
    ESTUDIANTE ||--o{ ALERTA : genera
    ESTUDIANTE ||--o{ INTERVENCION : recibe
    
    COMPONENTE_RIESGO ||--o{ VARIABLE_RIESGO : agrupa
    
    VARIABLE_RIESGO ||--o{ VALOR_VARIABLE : mide
    VARIABLE_RIESGO ||--o{ ALERTA : dispara
    
    ANIO_LECTIVO ||--o{ VALOR_VARIABLE : agrupa
    ANIO_LECTIVO ||--o{ ALERTA : contiene
    ANIO_LECTIVO ||--o{ INTERVENCION : registra
    
    NIVEL_RIESGO ||--o{ ALERTA : clasifica
```

---

## 🗄️ Descripción Detallada de Entidades

### **1. INSTITUCION**
Representa una institución educativa (colegio o escuela)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Nombre de la institución (único) |
| codigoDane | String | Código DANE (opcional, único) |
| tipo | Enum | PUBLICA \| PRIVADA |
| direccion | String | Dirección física |
| telefono | String | Número telefónico |
| activa | Boolean | Estado de la institución |
| fechaCreacion | DateTime | Fecha de registro |
| fechaActualizacion | DateTime | Última actualización |

**Relaciones:**
- Contiene muchos USUARIOS
- Matricula muchos ESTUDIANTES
- Organiza muchos GRADOS
- Planifica muchos ANIOS_LECTIVOS
- Define muchos COMPONENTES_RIESGO
- Define muchas VARIABLES_RIESGO

---

### **2. USUARIO**
Representa un usuario del sistema (Docente, Coordinador, Psicoorientador)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Nombre del usuario |
| apellido | String | Apellido del usuario |
| email | String | Correo electrónico (único) |
| password | String | Contraseña encriptada |
| rol | Enum | ADMINISTRADOR \| DOCENTE \| PSICOORIENTADOR |
| activo | Boolean | Estado del usuario |
| fechaCreacion | DateTime | Fecha de creación |
| fechaActualizacion | DateTime | Última actualización |
| ultimoAcceso | DateTime | Último acceso al sistema |
| institucionId | CUID (FK) | Referencia a INSTITUCION |

**Relaciones:**
- Pertenece a una INSTITUCION
- Registra muchos VALORES_VARIABLES
- Realiza muchas INTERVENCIONES

---

### **3. ESTUDIANTE**
Representa un estudiante matriculado en la institución

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Nombre del estudiante |
| apellido | String | Apellido del estudiante |
| documento | String | Número identificación (único por institución) |
| fechaNacimiento | DateTime | Fecha de nacimiento |
| sexo | Enum | MASCULINO \| FEMENINO \| OTRO |
| activo | Boolean | Estado del estudiante |
| fechaMatricula | DateTime | Fecha de matrícula |
| fechaActualizacion | DateTime | Última actualización |
| institucionId | CUID (FK) | Referencia a INSTITUCION |
| cursoId | CUID (FK) | Referencia a CURSO |

**Relaciones:**
- Matriculado en una INSTITUCION
- Inscrito en un CURSO
- Tiene muchos ACUDIENTES
- Posee muchos VALORES_VARIABLES
- Genera muchas ALERTAS
- Recibe muchas INTERVENCIONES

---

### **4. ACUDIENTE**
Representa un padre, madre o responsable del estudiante

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Nombre del acudiente |
| apellido | String | Apellido del acudiente |
| telefono | String | Número telefónico |
| email | String | Correo electrónico |
| parentesco | String | Relación con el estudiante |
| direccion | String | Dirección de residencia |
| activo | Boolean | Estado del acudiente |
| fechaCreacion | DateTime | Fecha de registro |
| fechaActualizacion | DateTime | Última actualización |
| estudianteId | CUID (FK) | Referencia a ESTUDIANTE |

**Relaciones:**
- Responsable de un ESTUDIANTE

---

### **5. GRADO**
Representa un grado académico (1°, 2°, ..., 11°)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| numero | Int | Número del grado (1-11) |
| nombreGrado | String | Nombre descriptivo (Primero, Segundo, etc.) |
| institucionId | CUID (FK) | Referencia a INSTITUCION |

**Relaciones:**
- Pertenece a una INSTITUCION
- Contiene muchos CURSOS

---

### **6. CURSO**
Representa un curso específico (6A, 6B, 7A, etc.)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Identificador del curso (6A, 6B, etc.) |
| gradoId | CUID (FK) | Referencia a GRADO |
| institucionId | CUID (FK) | Referencia a INSTITUCION |

**Relaciones:**
- Pertenece a un GRADO
- Pertenece a una INSTITUCION
- Matricula muchos ESTUDIANTES

---

### **7. ANIO_LECTIVO**
Representa un año académico

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| ano | Int | Año del calendario (ej: 2024) |
| fechaInicio | DateTime | Fecha de inicio del año lectivo |
| fechaFin | DateTime | Fecha de finalización |
| activo | Boolean | Indica si es el año lectivo activo |
| institucionId | CUID (FK) | Referencia a INSTITUCION |

**Relaciones:**
- Pertenece a una INSTITUCION
- Contiene muchos VALORES_VARIABLES
- Contiene muchas ALERTAS
- Registra muchas INTERVENCIONES

---

### **8. COMPONENTE_RIESGO**
Agrupa variables de riesgo relacionadas temáticamente

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Nombre del componente (único por institución) |
| descripcion | String | Descripción del componente |
| institucionId | CUID (FK) | Referencia a INSTITUCION |

**Relaciones:**
- Pertenece a una INSTITUCION
- Agrupa muchas VARIABLES_RIESGO

**Ejemplos de componentes:**
- Académico
- Familiar
- Económico
- Social
- Psicológico

---

### **9. VARIABLE_RIESGO**
Representa una variable específica de riesgo de deserción

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | String | Nombre de la variable (único por institución) |
| descripcion | String | Descripción detallada |
| peso | Float | Peso para cálculo de riesgo (0-1) |
| activa | Boolean | Indica si la variable está activa |
| componenteId | CUID (FK) | Referencia a COMPONENTE_RIESGO |
| institucionId | CUID (FK) | Referencia a INSTITUCION |

**Relaciones:**
- Pertenece a un COMPONENTE_RIESGO
- Pertenece a una INSTITUCION
- Posee muchos VALORES_VARIABLES
- Dispara muchas ALERTAS

**Ejemplos de variables:**
- Inasistencias
- Bajo rendimiento académico
- Falta de apoyo familiar
- Problemas económicos
- Conflictos conductuales

---

### **10. VALOR_VARIABLE_ESTUDIANTE**
Registro del valor de una variable para un estudiante en un período

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| valor | Float | Valor numérico de la variable (0-100) |
| observaciones | String | Notas adicionales |
| fechaRegistro | DateTime | Fecha de registro del valor |
| fechaActualizacion | DateTime | Última actualización |
| estudianteId | CUID (FK) | Referencia a ESTUDIANTE |
| variableId | CUID (FK) | Referencia a VARIABLE_RIESGO |
| anioLectivoId | CUID (FK) | Referencia a ANIO_LECTIVO |
| registradoPorId | CUID (FK) | Referencia a USUARIO (quien registró) |

**Relaciones:**
- Pertenece a un ESTUDIANTE
- Mide una VARIABLE_RIESGO
- Pertenece a un ANIO_LECTIVO
- Es registrada por un USUARIO

---

### **11. NIVEL_RIESGO**
Clasifica los niveles de riesgo por rangos de puntajes

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| nombre | Enum | BAJO \| MEDIO \| ALTO \| CRITICO |
| puntajeMinimo | Float | Puntaje mínimo del rango |
| puntajeMaximo | Float | Puntaje máximo del rango |
| color | String | Código de color (ej: #FF0000) |
| descripcion | String | Descripción del nivel |

**Relaciones:**
- Clasifica muchas ALERTAS

**Rangos típicos:**
- BAJO: 0-25
- MEDIO: 25-50
- ALTO: 50-75
- CRITICO: 75-100

---

### **12. ALERTA**
Notificación generada cuando un estudiante supera un nivel de riesgo

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| descripcion | String | Descripción de la alerta |
| activa | Boolean | Indica si la alerta está activa |
| fechaCreacion | DateTime | Fecha de creación de la alerta |
| fechaCierre | DateTime | Fecha de cierre (si está cerrada) |
| estudianteId | CUID (FK) | Referencia a ESTUDIANTE |
| variableId | CUID (FK) | Referencia a VARIABLE_RIESGO |
| nivelRiesgoId | CUID (FK) | Referencia a NIVEL_RIESGO |
| anioLectivoId | CUID (FK) | Referencia a ANIO_LECTIVO |

**Relaciones:**
- Generada por un ESTUDIANTE
- Disparada por una VARIABLE_RIESGO
- Clasificada en un NIVEL_RIESGO
- Pertenece a un ANIO_LECTIVO

---

### **13. INTERVENCION**
Registro de una intervención realizada para prevenir la deserción

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | CUID | Identificador único |
| descripcion | String | Descripción detallada de la intervención |
| tipo | Enum | ACADEMICA \| FAMILIAR \| PSICOLOGICA \| ECONOMICA \| SOCIAL \| CONVIVENCIA |
| resultado | Enum | PENDIENTE \| EN_PROCESO \| COMPLETADA \| NO_COMPLETADA \| CANCELADA |
| observaciones | String | Notas adicionales |
| fechaCreacion | DateTime | Fecha de creación |
| fechaActualizacion | DateTime | Última actualización |
| estudianteId | CUID (FK) | Referencia a ESTUDIANTE |
| usuarioId | CUID (FK) | Referencia a USUARIO (quien realiza) |
| anioLectivoId | CUID (FK) | Referencia a ANIO_LECTIVO |

**Relaciones:**
- Realizada para un ESTUDIANTE
- Realizada por un USUARIO
- Pertenece a un ANIO_LECTIVO

---

## 🔗 Tipos de Relaciones

| Relación | Tipo | Descripción |
|----------|------|-------------|
| INSTITUCION - USUARIO | 1:N | Una institución tiene muchos usuarios |
| INSTITUCION - ESTUDIANTE | 1:N | Una institución matricula muchos estudiantes |
| INSTITUCION - GRADO | 1:N | Una institución organiza muchos grados |
| GRADO - CURSO | 1:N | Un grado contiene muchos cursos |
| CURSO - ESTUDIANTE | 1:N | Un curso matricula muchos estudiantes |
| ESTUDIANTE - ACUDIENTE | 1:N | Un estudiante tiene muchos acudientes |
| ESTUDIANTE - VALOR_VARIABLE | 1:N | Un estudiante posee muchos valores de variables |
| USUARIO - VALOR_VARIABLE | 1:N | Un usuario registra muchos valores |
| ESTUDIANTE - ALERTA | 1:N | Un estudiante genera muchas alertas |
| ESTUDIANTE - INTERVENCION | 1:N | Un estudiante recibe muchas intervenciones |
| USUARIO - INTERVENCION | 1:N | Un usuario realiza muchas intervenciones |
| COMPONENTE_RIESGO - VARIABLE_RIESGO | 1:N | Un componente agrupa muchas variables |
| VARIABLE_RIESGO - VALOR_VARIABLE | 1:N | Una variable mide muchos valores |
| VARIABLE_RIESGO - ALERTA | 1:N | Una variable dispara muchas alertas |
| NIVEL_RIESGO - ALERTA | 1:N | Un nivel de riesgo clasifica muchas alertas |
| ANIO_LECTIVO - VALOR_VARIABLE | 1:N | Un año lectivo contiene muchos valores |
| ANIO_LECTIVO - ALERTA | 1:N | Un año lectivo contiene muchas alertas |
| ANIO_LECTIVO - INTERVENCION | 1:N | Un año lectivo registra muchas intervenciones |

---

## 📋 Enumeraciones (Enums)

### **Rol**
- `ADMINISTRADOR` - Coordinador de convivencia o administrador
- `DOCENTE` - Profesor
- `PSICOORIENTADOR` - Psicólogo u orientador

### **TipoInstitucion**
- `PUBLICA` - Institución pública
- `PRIVADA` - Institución privada

### **Sexo**
- `MASCULINO` - Sexo masculino
- `FEMENINO` - Sexo femenino
- `OTRO` - Otro sexo

### **NivelRiesgoEnum**
- `BAJO` - Nivel bajo de riesgo
- `MEDIO` - Nivel medio de riesgo
- `ALTO` - Nivel alto de riesgo
- `CRITICO` - Nivel crítico de riesgo

### **TipoIntervencion**
- `ACADEMICA` - Intervención académica
- `FAMILIAR` - Intervención familiar
- `PSICOLOGICA` - Intervención psicológica
- `ECONOMICA` - Intervención económica
- `SOCIAL` - Intervención social
- `CONVIVENCIA` - Intervención de convivencia

### **ResultadoIntervencion**
- `PENDIENTE` - Intervención pendiente
- `EN_PROCESO` - Intervención en proceso
- `COMPLETADA` - Intervención completada
- `NO_COMPLETADA` - Intervención no completada
- `CANCELADA` - Intervención cancelada

---

## 🔐 Constraints y Validaciones

### **Unique Constraints**
- `Institucion.nombre` - Nombres de instituciones únicos
- `Institucion.codigoDane` - Código DANE único
- `Usuario.email` - Correos únicos en el sistema
- `Estudiante.documento` - Documento único por institución
- `Grado.numero + institucionId` - Grado único por institución
- `Curso.nombre + gradoId` - Curso único por grado
- `AnioLectivo.ano + institucionId` - Año único por institución
- `ComponenteRiesgo.nombre + institucionId` - Componente único por institución
- `VariableRiesgo.nombre + institucionId` - Variable única por institución
- `ValorVariableEstudiante.estudianteId + variableId + anioLectivoId` - Un valor por estudiante-variable-año

### **Foreign Key Constraints**
- **OnDelete: CASCADE** - Al eliminar padre, se eliminan todos los registros hijos
  - Institucion → Usuario, Estudiante, Grado, AnioLectivo, etc.
  - Curso → Estudiante, Variable, etc.
  - Estudiante → Acudiente, ValorVariable, Alerta, Intervencion

- **OnDelete: RESTRICT** - No se puede eliminar si hay registros relacionados
  - Curso → Estudiante (no se puede eliminar un curso si tiene estudiantes)
  - VariableRiesgo → ValorVariable
  - Usuario → Intervencion (no se puede eliminar un usuario que realizó intervenciones)

---

## 📊 Casos de Uso Principales

### **1. Registro de Valores de Variables**
Estudiante → Valor Variable ← Usuario ← Variable Riesgo

### **2. Generación de Alertas**
Valor Variable → (sube de umbral) → Alerta
Nivel Riesgo (clasificación)

### **3. Planificación de Intervenciones**
Alerta → Intervencion → Usuario (Psicoorientador/Docente)
Intervencion → Resultado

### **4. Seguimiento por Periodo**
AnioLectivo → Valores Variables → Alertas → Intervenciones

### **5. Generación de Reportes**
Institución → Cursos/Grados → Estudiantes → Variables → Tendencias

---

## 🗂️ Índices (Indexes)

Para optimización de consultas:
- `Usuario.institucionId`
- `Usuario.email`
- `Estudiante.institucionId`
- `Estudiante.cursoId`
- `Grado.institucionId`
- `Curso.gradoId`
- `Curso.institucionId`
- `AnioLectivo.institucionId`
- `ComponenteRiesgo.institucionId`
- `VariableRiesgo.componenteId`
- `VariableRiesgo.institucionId`
- `ValorVariableEstudiante.estudianteId`
- `ValorVariableEstudiante.variableId`
- `ValorVariableEstudiante.anioLectivoId`
- `Alerta.estudianteId`
- `Alerta.variableId`
- `Alerta.nivelRiesgoId`
- `Alerta.activa`
- `Intervencion.estudianteId`
- `Intervencion.usuarioId`
- `Intervencion.resultado`
- `Acudiente.estudianteId`

---

## 📝 Notas Importantes

1. **ID Campos**: Se utiliza CUID (Collision-resistant ID) para todos los identificadores primarios
2. **Timestamps**: Todas las entidades tienen `fechaCreacion` y `fechaActualizacion`
3. **Soft Deletes**: Se utiliza el campo `activo` para realizar eliminaciones lógicas
4. **Datos de Auditoría**: `registradoPor` registra quién realiza cada acción importante
5. **Validaciones de Unicidad**: Se valida uniqueness en múltiples campos/combinaciones
6. **Relaciones de Cascada**: Al eliminar una institución se eliminan todos sus datos

---

## 📌 Versión del Documento
- **Versión**: 1.0
- **Última Actualización**: 28 de marzo de 2026
- **Estado**: Vigente
