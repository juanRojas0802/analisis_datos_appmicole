# 📋 Diagrama de Casos de Uso - AppMicole
## Sistema Inteligente de Prevención de Deserción Escolar

---

## 📌 Contexto del Sistema

### 🎯 Objetivo General
AppMicole es un sistema integral basado en análisis de datos que identifica estudiantes en riesgo de deserción escolar y facilita intervenciones educativas efectivas mediante machine learning, dashboards interactivos y alertas automáticas.

### 👥 Actores del Sistema

| Actor | Descripción | Permisos |
|-------|-------------|----------|
| **Administrador** | Coordinador de convivencia o administrador de la institución | Acceso total al sistema, gestión de usuarios, configuración de variables de riesgo |
| **Docente** | Profesor responsable de una materia o grupo | Registro de asistencias, calificaciones, observaciones de estudiantes |
| **Psicoorientador** | Psicólogo u orientador de la institución | Visualización de alertas, planificación de intervenciones, seguimiento |
| **Sistema (Automático)** | Procesos automatizados del sistema | Generación de alertas, cálculo de riesgo, envío de notificaciones |

---

## 🎭 Casos de Uso Principales

### **1. Módulo de Autenticación**

#### CU-AUTH-001: Autenticarse en el Sistema
- **Actor Principal:** Usuario (Administrador, Docente, Psicoorientador)
- **Precondición:** Usuario registrado en el sistema
- **Flujo Normal:**
  1. Usuario ingresa credenciales (email y contraseña)
  2. Sistema valida las credenciales
  3. Sistema genera token JWT
  4. Sistema redirige al dashboard principal
- **Postcondición:** Usuario autenticado en sesión activa

#### CU-AUTH-002: Registrarse en el Sistema
- **Actor Principal:** Usuario nuevo
- **Flujo Normal:**
  1. Usuario completa formulario de registro
  2. Sistema valida datos
  3. Sistema crea cuenta de usuario
  4. Sistema envía confirmación
- **Postcondición:** Usuario registrado e inactivo (requiere activación de admin)

#### CU-AUTH-003: Cerrar Sesión
- **Actor Principal:** Usuario autenticado
- **Flujo Normal:**
  1. Usuario selecciona opción "Cerrar Sesión"
  2. Sistema invalida token JWT
  3. Sistema redirige a página de login
- **Postcondición:** Sesión cerrada

---

### **2. Módulo de Gestión de Instituciones**

#### CU-INST-001: Crear Institución
- **Actor Principal:** Administrador
- **Precondición:** Usuario con rol ADMINISTRADOR
- **Datos:** Nombre, DANE, tipo (pública/privada), dirección, teléfono
- **Postcondición:** Institución creada y activa

#### CU-INST-002: Consultar Instituciones
- **Actor Principal:** Administrador
- **Flujo Normal:**
  1. Sistema lista todas las instituciones registradas
  2. Sistema muestra datos básicos de cada una
- **Postcondición:** Instituciones visualizadas

#### CU-INST-003: Editar Institución
- **Actor Principal:** Administrador
- **Precondición:** Institución existe
- **Postcondición:** Datos de institución actualizados

#### CU-INST-004: Desactivar Institución
- **Actor Principal:** Administrador
- **Postcondición:** Institución marcada como inactiva

---

### **3. Módulo de Gestión de Usuarios**

#### CU-USU-001: Crear Usuario
- **Actor Principal:** Administrador
- **Datos:** Nombre, apellido, email, rol (Docente, Psicoorientador)
- **Postcondición:** Usuario creado e inactivo hasta confirmación

#### CU-USU-002: Asignar Usuario a Institución
- **Actor Principal:** Administrador
- **Precondición:** Usuario y institución existen
- **Postcondición:** Usuario vinculado a institución

#### CU-USU-003: Cambiar Rol de Usuario
- **Actor Principal:** Administrador
- **Datos:** Nuevo rol
- **Postcondición:** Rol actualizado

#### CU-USU-004: Desactivar Usuario
- **Actor Principal:** Administrador
- **Postcondición:** Usuario inactivo (no puede acceder)

#### CU-USU-005: Listar Usuarios
- **Actor Principal:** Administrador
- **Flujo Normal:**
  1. Sistema lista usuarios por institución
  2. Muestra rol, estado, último acceso
- **Postcondición:** Usuarios visualizados

---

### **4. Módulo Académico**

#### CU-ACAD-001: Registrar Grados
- **Actor Principal:** Administrador
- **Datos:** Número (1-11), nombre descriptivo
- **Postcondición:** Grado creado

#### CU-ACAD-002: Crear Cursos
- **Actor Principal:** Administrador
- **Datos:** Nombre (ej: 6A, 6B), grado asociado
- **Postcondición:** Curso creado

#### CU-ACAD-003: Matricular Estudiantes en Curso
- **Actor Principal:** Administrador/Docente
- **Datos:** Estudiante, curso, año lectivo
- **Postcondición:** Estudiante matriculado

#### CU-ACAD-004: Crear Año Lectivo
- **Actor Principal:** Administrador
- **Datos:** Año, fechas de inicio/fin
- **Postcondición:** Año lectivo creado y activo

---

### **5. Módulo de Estudiantes**

#### CU-EST-001: Registrar Estudiante
- **Actor Principal:** Administrador/Docente
- **Datos:** Nombre, apellido, documento, fecha nacimiento, sexo, institución
- **Postcondición:** Estudiante creado

#### CU-EST-002: Registrar Acudientes
- **Actor Principal:** Administrador/Docente
- **Datos:** Nombre, parentesco, teléfono, email, dirección
- **Postcondición:** Acudientes vinculados a estudiante

#### CU-EST-003: Consultar Información del Estudiante
- **Actor Principal:** Docente, Psicoorientador, Administrador
- **Flujo Normal:**
  1. Sistema muestra datos básicos
  2. Sistema muestra histórico de variables
  3. Sistema muestra alertas activas
  4. Sistema muestra intervenciones
- **Postcondición:** Información visualizada

#### CU-EST-004: Editar Datos del Estudiante
- **Actor Principal:** Administrador/Docente
- **Datos:** Datos básicos del estudiante
- **Postcondición:** Datos actualizados

#### CU-EST-005: Desactivar Estudiante
- **Actor Principal:** Administrador
- **Postcondición:** Estudiante inactivo

---

### **6. Módulo de Riesgo y Variables**

#### CU-RIESGO-001: Definir Componentes de Riesgo
- **Actor Principal:** Administrador
- **Datos:** Nombre, descripción (ej: Académico, Familiar, Económico)
- **Postcondición:** Componente de riesgo creado
- **Ejemplos:** Académico, Familiar, Económico, Social, Psicológico

#### CU-RIESGO-002: Definir Variables de Riesgo
- **Actor Principal:** Administrador
- **Datos:**
  - Nombre (ej: Inasistencias, Bajo Rendimiento)
  - Componente asociado
  - Peso (0-1) para cálculo de riesgo
  - Descripción
- **Postcondición:** Variable de riesgo creada
- **Ejemplos:**
  - Inasistencias (Académico)
  - Bajo rendimiento académico (Académico)
  - Falta de apoyo familiar (Familiar)
  - Problemas económicos (Económico)
  - Conflictos conductuales (Social)

#### CU-RIESGO-003: Registrar Valor de Variable para Estudiante
- **Actor Principal:** Docente/Psicoorientador/Administrador
- **Datos:**
  - Estudiante
  - Variable de riesgo
  - Valor (0-100)
  - Observaciones
  - Año lectivo
- **Flujo Normal:**
  1. Usuario selecciona estudiante y variable
  2. Usuario ingresa valor numérico
  3. Sistema valida el rango (0-100)
  4. Sistema calcula riesgo agregado
  5. Sistema verifica si se disparan alertas
- **Postcondición:** Valor registrado, alertas generadas si aplica

#### CU-RIESGO-004: Activar/Desactivar Variable de Riesgo
- **Actor Principal:** Administrador
- **Precondición:** Variable existe
- **Postcondición:** Estado de variable modificado

#### CU-RIESGO-005: Definir Niveles de Riesgo
- **Actor Principal:** Administrador
- **Datos:** BAJO (0-25), MEDIO (25-50), ALTO (50-75), CRÍTICO (75-100)
- **Postcondición:** Niveles configurados

---

### **7. Módulo de Alertas**

#### CU-ALERTA-001: Generar Alerta Automática
- **Actor Principal:** Sistema (automático)
- **Precondición:** Valor de variable supera umbral configurado
- **Flujo Normal:**
  1. Sistema detecta que valor supera umbral
  2. Sistema calcula nivel de riesgo (BAJO, MEDIO, ALTO, CRÍTICO)
  3. Sistema crea alerta con clasificación
  4. Sistema notifica a psicoorientadores
  5. Sistema registra timestamp
- **Postcondición:** Alerta creada y activa

#### CU-ALERTA-002: Consultar Alertas Activas
- **Actor Principal:** Psicoorientador/Administrador
- **Flujo Normal:**
  1. Sistema filtra alertas activas
  2. Sistema ordena por nivel de riesgo
  3. Sistema muestra estudiante, variable, nivel, fecha
- **Postcondición:** Alertas visualizadas

#### CU-ALERTA-003: Visualizar Detalle de Alerta
- **Actor Principal:** Psicoorientador/Administrador
- **Flujo Normal:**
  1. Usuario selecciona una alerta
  2. Sistema muestra detalles completos
  3. Sistema muestra histórico del estudiante
  4. Sistema muestra intervenciones asociadas
- **Postcondición:** Detalles visualizados

#### CU-ALERTA-004: Cerrar Alerta
- **Actor Principal:** Psicoorientador/Administrador
- **Precondición:** Alerta activa
- **Datos:** Fecha de cierre, observaciones
- **Postcondición:** Alerta marcada como cerrada

#### CU-ALERTA-005: Filtrar Alertas
- **Actor Principal:** Psicoorientador/Administrador
- **Datos:** Por nivel de riesgo, curso, variable, fecha
- **Postcondición:** Alertas filtradas visualizadas

---

### **8. Módulo de Intervenciones**

#### CU-INT-001: Planificar Intervención
- **Actor Principal:** Psicoorientador/Administrador
- **Datos:**
  - Estudiante
  - Tipo (Académica, Familiar, Psicológica, Económica, Social, Convivencia)
  - Descripción
  - Responsable
- **Flujo Normal:**
  1. Usuario selecciona estudiante o alerta
  2. Usuario selecciona tipo de intervención
  3. Usuario completa descripción y asigna responsable
  4. Sistema crea registro de intervención
  5. Sistema notifica al responsable
- **Postcondición:** Intervención creada con estado PENDIENTE

#### CU-INT-002: Registrar Progreso de Intervención
- **Actor Principal:** Usuario responsable de intervención
- **Datos:**
  - Intervención
  - Observaciones de progreso
  - Fecha de actualización
- **Postcondición:** Progreso registrado

#### CU-INT-003: Completar Intervención
- **Actor Principal:** Usuario responsable
- **Datos:** Resultado (COMPLETADA, NO_COMPLETADA, CANCELADA), observaciones finales
- **Flujo Normal:**
  1. Usuario marca intervención como completada
  2. Sistema registra fecha de cierre
  3. Sistema archiva registro
- **Postcondición:** Intervención cerrada

#### CU-INT-004: Consultar Intervenciones
- **Actor Principal:** Psicoorientador/Administrador
- **Flujo Normal:**
  1. Sistema lista intervenciones del período
  2. Filtrada por estado (Pendiente, En proceso, Completada)
  3. Muestra estudiante, tipo, responsable, fecha
- **Postcondición:** Intervenciones visualizadas

#### CU-INT-005: Generar Reporte de Intervenciones
- **Actor Principal:** Administrador/Psicoorientador
- **Datos:** Filtros por período, tipo, estudiante
- **Postcondición:** Reporte generado en PDF/Excel

---

### **9. Módulo de Asistencias**

#### CU-ASIST-001: Registrar Inasistencia
- **Actor Principal:** Docente
- **Datos:** Estudiante, fecha, justificada (sí/no), observación
- **Postcondición:** Inasistencia registrada

#### CU-ASIST-002: Consultar Reporte de Asistencia
- **Actor Principal:** Docente/Administrador
- **Flujo Normal:**
  1. Sistema calcula porcentaje de asistencia
  2. Sistema identifica estudiantes con asistencia crítica
  3. Sistema genera reporte por período
- **Postcondición:** Reporte visualizado

#### CU-ASIST-003: Vincular Asistencia a Variable de Riesgo
- **Actor Principal:** Sistema (automático)
- **Flujo Normal:**
  1. Sistema calcula inasistencias del período
  2. Sistema actualiza valor de variable "Inasistencias"
  3. Sistema verifica si se disparan alertas
- **Postcondición:** Variable de riesgo actualizada

---

### **10. Módulo de Cuestionarios**

#### CU-CUES-001: Crear Cuestionario
- **Actor Principal:** Administrador/Psicoorientador
- **Datos:** Título, descripción, preguntas, opciones de respuesta
- **Postcondición:** Cuestionario creado

#### CU-CUES-002: Asignar Cuestionario a Estudiante
- **Actor Principal:** Administrador/Psicoorientador
- **Datos:** Estudiante, cuestionario, fecha límite
- **Postcondición:** Asignación registrada

#### CU-CUES-003: Responder Cuestionario
- **Actor Principal:** Estudiante (vía sistema)
- **Flujo Normal:**
  1. Estudiante recibe notificación de cuestionario
  2. Estudiante completa respuestas
  3. Sistema registra respuestas
- **Postcondición:** Cuestionario respondido

#### CU-CUES-004: Analizar Resultados de Cuestionario
- **Actor Principal:** Psicoorientador/Administrador
- **Flujo Normal:**
  1. Sistema compila respuestas
  2. Sistema identifica patrones
  3. Sistema vincula a variables de riesgo
  4. Sistema genera análisis
- **Postcondición:** Análisis visualizado

---

### **11. Módulo de Reportes y Análisis**

#### CU-REP-001: Generar Reporte de Estadísticas Generales
- **Actor Principal:** Administrador
- **Datos:** Período, institución, filtros
- **Flujo Normal:**
  1. Sistema recopila datos generales
  2. Calcula total de estudiantes
  3. Calcula promedio de alertas
  4. Calcula tasa de deserción
- **Postcondición:** Reporte generado (PDF/Excel)

#### CU-REP-002: Generar Reporte de Distribución de Riesgo
- **Actor Principal:** Administrador/Psicoorientador
- **Flujo Normal:**
  1. Sistema agrupa estudiantes por nivel de riesgo
  2. Genera gráficos de distribución
  3. Identifica estudiantes críticos
- **Postcondición:** Reporte visualizado

#### CU-REP-003: Generar Reporte de Alertas Activas
- **Actor Principal:** Administrador
- **Flujo Normal:**
  1. Sistema lista alertas sin cerrar
  2. Agrupa por variable, nivel, curso
  3. Genera estadísticas temporales
- **Postcondición:** Reporte generado

#### CU-REP-004: Visualizar Dashboard Principal
- **Actor Principal:** Administrador/Psicoorientador
- **Componentes:**
  - Tarjetas de estadísticas (Total estudiantes, alertas activas, intervenciones)
  - Gráfico de distribución de riesgo
  - Gráfico de evolución de alertas (últimas 7 días)
  - Tabla de estudiantes en riesgo crítico
  - Gráfico de intervenciones por tipo
- **Postcondición:** Dashboard visualizado en tiempo real

#### CU-REP-005: Exportar Reportes
- **Actor Principal:** Administrador
- **Datos:** Formato (PDF, Excel, CSV)
- **Postcondición:** Archivo generado y descargado

#### CU-REP-006: Generar Reportes Personalizados
- **Actor Principal:** Administrador
- **Datos:** Variables, filtros, período, formato
- **Postcondición:** Reporte personalizado generado

---

### **12. Módulo de Observaciones**

#### CU-OBS-001: Registrar Observación sobre Estudiante
- **Actor Principal:** Docente/Psicoorientador
- **Datos:** Estudiante, observación, categoría, fecha
- **Postcondición:** Observación registrada

#### CU-OBS-002: Consultar Historial de Observaciones
- **Actor Principal:** Psicoorientador/Administrador
- **Flujo Normal:**
  1. Sistema lista observaciones del estudiante
  2. Ordena cronológicamente
  3. Agrupa por categoría
- **Postcondición:** Historial visualizado

#### CU-OBS-003: Vincular Observación a Variable de Riesgo
- **Actor Principal:** Psicoorientador
- **Datos:** Observación, variable de riesgo
- **Postcondición:** Vinculación registrada

---

## 🔄 Flujos de Interacción Principales

### **Flujo 1: Detección y Respuesta a Riesgo**
```
Docente registra asistencia/calificaciones
        ↓
Sistema actualiza variable de riesgo
        ↓
Valor supera umbral → Sistema genera ALERTA
        ↓
Psicoorientador visualiza alerta
        ↓
Psicoorientador planifica INTERVENCIÓN
        ↓
Usuario responsable ejecuta intervención
        ↓
Sistema registra progreso y resultados
        ↓
Generación de REPORTES de seguimiento
```

### **Flujo 2: Configuración del Sistema**
```
Administrador define componentes de riesgo
        ↓
Administrador define variables de riesgo
        ↓
Administrador configura pesos y umbrales
        ↓
Administrador crea año lectivo
        ↓
Administrador organiza grados y cursos
        ↓
Docente matricula estudiantes
        ↓
Sistema listo para operación
```

### **Flujo 3: Monitoreo Continuo**
```
Dashboard muestra estadísticas en tiempo real
        ↓
Sistema detecta cambios en variables
        ↓
Alertas actualizadas automáticamente
        ↓
Reportes se regeneran periódicamente
        ↓
Intervenciones se actualizan
        ↓
Psicoorientador visualiza cambios
```

---

## 📊 Matriz de Actores vs Casos de Uso

| Caso de Uso | Admin | Docente | Psicoorientador | Sistema |
|-------------|-------|---------|-----------------|---------|
| Autenticarse | ✅ | ✅ | ✅ | - |
| Crear Institución | ✅ | - | - | - |
| Gestionar Usuarios | ✅ | - | - | - |
| Registrar Estudiante | ✅ | ✅ | - | - |
| Registrar Variables | ✅ | - | - | - |
| Registrar Valor Variable | ✅ | ✅ | ✅ | - |
| **Generar Alerta** | - | - | - | **✅** |
| Consultar Alertas | ✅ | - | ✅ | - |
| Planificar Intervención | ✅ | - | ✅ | - |
| Registrar Asistencia | - | ✅ | - | - |
| Visualizar Dashboard | ✅ | - | ✅ | - |
| Generar Reportes | ✅ | - | ✅ | - |

---

## 🎨 Información para Lucidchart

### Colores Recomendados por Actor
- **Administrador:** Azul (#1e3a8a)
- **Docente:** Verde (#10b981)
- **Psicoorientador:** Naranja (#f97316)
- **Sistema (Automático):** Rojo (#ef4444)

### Niveles de Complejidad Sugeridos

**Opción 1: Diagrama Simplificado** (7-10 casos de uso)
- Enfoque en flujos principales
- Actores principales: Admin, Docente, Psicoorientador
- Casos: Autenticar, Registrar Estudiante, Registrar Variable, Generar Alerta, Planificar Intervención, Ver Dashboard, Generar Reportes

**Opción 2: Diagrama Completo** (Todos los 40+ casos de uso)
- 12 módulos claramente delimitados
- Todos los actores incluidos
- Todas las relaciones de extensión e inclusión

**Opción 3: Diagrama por Módulos** (Diagramas separados)
- Módulo de Riesgo
- Módulo de Intervenciones
- Módulo Académico
- etc.

---

## 📝 Relaciones Especiales

### Inclusiones (Include) - Casos que SIEMPRE ocurren juntos
- Registrar Valor Variable → Verificar si se disparan alertas
- Planificar Intervención → Notificar responsable
- Generar Alerta → Clasificar por nivel de riesgo

### Extensiones (Extend) - Casos opcionales
- Registrar Estudiante [puede extender] → Registrar Acudientes
- Completar Intervención [puede extender] → Generar Reporte

---

## 🔐 Restricciones de Acceso

- **Solo Administrador:** Gestión de instituciones, usuarios, configuración de variables
- **Doctente + Psicoorientador:** Registro de datos de estudiantes
- **Solo Psicoorientador:** Planificación de intervenciones
- **Administrador + Psicoorientador:** Visualización de reportes
- **Sistema (Automático):** Generación de alertas, cálculos de riesgo

---

## ✅ Validaciones Importantes

1. **Email único** - No pueden haber dos usuarios con mismo email
2. **Documento único por institución** - Estudiantes sin documentos duplicados
3. **Rango de valores (0-100)** - Variables de riesgo validadas
4. **Peso total de variables** - Debe sumar máximo 1.0
5. **Año lectivo único** - No pueden haber dos años iguales en misma institución
6. **Variable única por institución** - Nombres de variables no se repiten

---

## 📚 Referencias
- Modelo Entidad-Relación: [ERM.md](ERM.md)
- Manual de Usuario: [MANUAL_DE_USUARIO.md](MANUAL_DE_USUARIO.md)
- Arquitectura: [backend/ARCHITECTURE.md](backend/ARCHITECTURE.md)
