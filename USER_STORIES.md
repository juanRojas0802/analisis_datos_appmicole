# Historias de Usuario - Sistema de Prevención de Deserción Escolar
## AppMicole

---

## 📋 Tabla de Contenidos
1. [Gestión de Instituciones](#gestión-de-instituciones)
2. [Gestión de Usuarios](#gestión-de-usuarios)
3. [Gestión de Estudiantes](#gestión-de-estudiantes)
4. [Gestión de Variables de Riesgo](#gestión-de-variables-de-riesgo)
5. [Registro de Valores y Alertas](#registro-de-valores-y-alertas)
6. [Intervenciones](#intervenciones)
7. [Reportes y Análisis](#reportes-y-análisis)

---

## 🏢 Gestión de Instituciones

### US-001: Registrar una Nueva Institución
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador, quiero registrar una nueva institución educativa en el sistema para poder gestionar sus usuarios, estudiantes y datos de riesgo.

**Criterios de Aceptación:**
- [ ] Puedo acceder a un formulario para crear nuevas instituciones
- [ ] Puedo ingresar: nombre, tipo (pública/privada), código DANE, dirección y teléfono
- [ ] El sistema valida que el nombre sea único
- [ ] El sistema valida que el código DANE sea único (si se proporciona)
- [ ] Recibo confirmación cuando la institución se crea exitosamente
- [ ] Puedo ver un listado de todas las instituciones registradas

**Notas Técnicas:**
- Crear endpoint POST `/api/instituciones`
- Validar unicidad en base de datos
- Guardar fecha de creación automáticamente

---

### US-002: Actualizar Información de Institución
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador, quiero actualizar la información de una institución (direccion, teléfono, estado) sin afectar sus datos históricos.

**Criterios de Aceptación:**
- [ ] Puedo editar información de instituciones existentes
- [ ] No puedo cambiar el nombre de una institución
- [ ] Puedo cambiar el estado (activa/inactiva)
- [ ] Se registra la fecha de actualización automáticamente
- [ ] Los cambios se aplican inmediatamente

**Notas Técnicas:**
- Crear endpoint PUT `/api/instituciones/:id`
- Mantener auditoría de cambios

---

### US-003: Desactivar una Institución
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 2

**Descripción:**
Como administrador, quiero desactivar una institución para que el sistema no registre nuevos datos, pero mantener su historial.

**Criterios de Aceptación:**
- [ ] Puedo cambiar el estado de una institución a inactiva
- [ ] Al desactivar, se desactivan automáticamente sus usuarios
- [ ] Se mantienen todos los datos históricos
- [ ] Puedo reactivar una institución desactivada
- [ ] Se registra quién y cuándo realizó el cambio

**Notas Técnicas:**
- Usar lógica de soft delete (campo `activa`)
- Cascada de desactivación a usuarios

---

## 👥 Gestión de Usuarios

### US-004: Crear Cuenta de Usuario
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador, quiero crear cuentas para docentes, psicoorientadores y coordinadores para que puedan acceder al sistema.

**Criterios de Aceptación:**
- [ ] Puedo crear usuarios con los roles: Administrador, Docente, Psicoorientador
- [ ] Debo especificar: nombre, apellido, email, institución
- [ ] El sistema valida que el email sea único
- [ ] Se genera una contraseña temporal que debe cambiarse en el primer acceso
- [ ] Recibo confirmación del usuario creado
- [ ] El usuario puede recibir un email con sus credenciales temporales

**Notas Técnicas:**
- Crear endpoint POST `/api/usuarios`
- Encriptar contraseña
- Generar contraseña temporal
- Enviar email de bienvenida

---

### US-005: Cambiar Contraseña
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 1

**Descripción:**
Como usuario del sistema, quiero cambiar mi contraseña para mantener la seguridad de mi cuenta.

**Criterios de Aceptación:**
- [ ] Puedo acceder a una sección de seguridad/perfil
- [ ] Debo proporcionar mi contraseña actual
- [ ] Debo ingresar la nueva contraseña dos veces
- [ ] El sistema valida que la contraseña tenga al menos 8 caracteres
- [ ] Después del cambio, debo iniciar sesión nuevamente
- [ ] Se registra el cambio en auditoría

**Notas Técnicas:**
- Crear endpoint PUT `/api/usuarios/:id/cambiar-contrasena`
- Validar contraseña actual
- Encriptar nueva contraseña

---

### US-006: Gestionar Permisos de Usuarios
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 3

**Descripción:**
Como administrador, quiero gestionar los permisos específicos de cada usuario para controlar qué puede hacer en el sistema.

**Criterios de Aceptación:**
- [ ] Puedo asignar permisos a usuarios individuales
- [ ] Los permisos incluyen: ver alertas, crear intervenciones, generar reportes, gestionar variables
- [ ] Un usuario hereda permisos de su rol base
- [ ] Puedo otorgar o revocar permisos adicionales
- [ ] Se mantiene un historial de cambios de permisos
- [ ] Los cambios toman efecto inmediatamente

**Notas Técnicas:**
- Implementar sistema de roles y permisos (RBAC)
- Crear endpoint PUT `/api/usuarios/:id/permisos`

---

### US-007: Ver Perfil de Usuario
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 1

**Descripción:**
Como usuario, quiero ver mi información de perfil y la de otros usuarios de mi institución.

**Criterios de Aceptación:**
- [ ] Puedo ver mi información de perfil
- [ ] Puedo ver información de otros usuarios de mi institución
- [ ] Se muestra: nombre, email, rol, institución
- [ ] Se muestra la fecha del último acceso
- [ ] Puedo editar mi propio perfil (nombre, teléfono de contacto)

**Notas Técnicas:**
- Crear endpoint GET `/api/usuarios/me`
- Crear endpoint GET `/api/usuarios/:id`

---

### US-008: Desactivar Usuario
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 2

**Descripción:**
Como administrador, quiero desactivar a un usuario para que no pueda acceder al sistema sin eliminar sus datos históricos.

**Criterios de Aceptación:**
- [ ] Puedo desactivar un usuario
- [ ] Un usuario desactivado no puede iniciar sesión
- [ ] Se mantienen todos los datos registrados por este usuario
- [ ] Puedo reactivar un usuario desactivado
- [ ] Se registra quién y cuándo realizó el cambio

**Notas Técnicas:**
- Usar campo `activo` en tabla usuarios
- Validar en login que usuario esté activo

---

## 👨‍🎓 Gestión de Estudiantes

### US-009: Registrar Nuevo Estudiante
**Rol:** Administrador, Docente  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador o docente, quiero registrar un nuevo estudiante en el sistema para que pueda ser monitoreado en cuanto a riesgo de deserción.

**Criterios de Aceptación:**
- [ ] Puedo acceder a un formulario de registro de estudiantes
- [ ] Debo ingresar: nombre, apellido, documento, fecha de nacimiento, sexo, grado/curso
- [ ] El sistema valida que el documento sea único por institución
- [ ] Puedo asignar estudiantes a un curso
- [ ] Se registra la fecha de matrícula automáticamente
- [ ] Recibo confirmación del registro

**Notas Técnicas:**
- Crear endpoint POST `/api/estudiantes`
- Validar documento único
- Validar grado/curso válido

---

### US-010: Actualizar Información del Estudiante
**Rol:** Administrador, Docente  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 1

**Descripción:**
Como docente, quiero actualizar información del estudiante (teléfono de contacto, dirección) cuando ésta cambia.

**Criterios de Aceptación:**
- [ ] Puedo editar la información del estudiante
- [ ] No puedo cambiar el documento
- [ ] Puedo cambiar de curso/grado
- [ ] Se registra la fecha de actualización
- [ ] Recibo confirmación del cambio

**Notas Técnicas:**
- Crear endpoint PUT `/api/estudiantes/:id`
- Auditoría de cambios

---

### US-011: Registrar Acudientes
**Rol:** Administrador, Docente  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 2

**Descripción:**
Como docente, quiero registrar los acudientes (padres/tutores) de un estudiante para poder contactarlos en caso de alertas o intervenciones.

**Criterios de Aceptación:**
- [ ] Puedo agregar múltiples acudientes por estudiante
- [ ] Debo ingresar: nombre, apellido, teléfono, email, parentesco
- [ ] Puedo editar información de acudientes
- [ ] Puedo designar un acudiente como responsable principal
- [ ] Puedo desactivar acudientes (cambio de tutor)
- [ ] Se valida que al menos haya un acudiente activo

**Notas Técnicas:**
- Crear endpoint POST/PUT/DELETE `/api/estudiantes/:id/acudientes`
- Validación de email

---

### US-012: Ver Listado de Estudiantes
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como docente, quiero ver el listado de todos mis estudiantes para monitorear su estado de riesgo.

**Criterios de Aceptación:**
- [ ] Puedo ver todos los estudiantes de mi curso
- [ ] Puedo filtrar por grado, curso, estado de riesgo
- [ ] Puedo buscar por nombre o documento
- [ ] Se muestra el nivel de riesgo actual de cada estudiante (color)
- [ ] Puedo ver cuántas alertas activas tiene cada estudiante
- [ ] Puedo exportar el listado a Excel/PDF

**Notas Técnicas:**
- Crear endpoint GET `/api/estudiantes` con filtros
- Implementar búsqueda y paginación
- Calcular nivel de riesgo en tiempo real

---

### US-013: Ver Detalle del Estudiante
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 2

**Descripción:**
Como docente, quiero ver un perfil completo del estudiante con su historial de riesgo, alertas e intervenciones.

**Criterios de Aceptación:**
- [ ] Puedo ver información personal del estudiante
- [ ] Puedo ver sus acudientes
- [ ] Puedo ver sus valores de variables registrados
- [ ] Puedo ver el historial de alertas (activas y cerradas)
- [ ] Puedo ver el historial de intervenciones
- [ ] Puedo ver un gráfico de tendencia de riesgo
- [ ] Se muestra la evolución del riesgo en el tiempo

**Notas Técnicas:**
- Crear endpoint GET `/api/estudiantes/:id`
- Incluir datos relacionados
- Generar gráficos con Chart.js

---

### US-014: Cambiar de Curso/Grado
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 2

**Descripción:**
Como administrador, quiero cambiar un estudiante de curso o grado (promoción, cambio de grupo) sin perder su historial.

**Criterios de Aceptación:**
- [ ] Puedo cambiar el curso/grado de un estudiante
- [ ] Se mantiene todo el historial de riesgo anterior
- [ ] Los valores y alertas anterior siguen siendo visibles
- [ ] El estudiante aparece en el nuevo curso inmediatamente
- [ ] Se registra el cambio con fecha y quién lo realizó

**Notas Técnicas:**
- Crear endpoint PUT `/api/estudiantes/:id/curso`
- No eliminar datos históricos

---

### US-015: Desactivar Estudiante
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 2

**Descripción:**
Como administrador, quiero desactivar un estudiante (retiro, deserción) sin eliminar su información histórica.

**Criterios de Aceptación:**
- [ ] Puedo cambiar el estado de un estudiante a inactivo
- [ ] Un estudiante inactivo no aparece en listados normales
- [ ] Se mantiene todo su historial para análisis
- [ ] Puedo ver estudiantes desactivados en una vista separada
- [ ] Puedo reactivar un estudiante si regresa

**Notas Técnicas:**
- Usar campo `activo`
- Permitir filtrar por estado

---

## 📊 Gestión de Variables de Riesgo

### US-016: Crear Variable de Riesgo
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador, quiero definir las variables de riesgo que se monitorearán en mi institución para personalizar el sistema según nuestras necesidades.

**Criterios de Aceptación:**
- [ ] Puedo crear nuevas variables de riesgo
- [ ] Debo especificar: nombre, descripción, componente, peso (0-1)
- [ ] El nombre es único por institución
- [ ] Debo asignar un componente existente (Académico, Familiar, etc.)
- [ ] El peso afecta el cálculo del riesgo global
- [ ] Puedo ver todas las variables definidas

**Notas Técnicas:**
- Crear endpoint POST `/api/variables-riesgo`
- Validar peso entre 0 y 1
- Validar componente válido

---

### US-017: Organizar Variables en Componentes
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador, quiero organizar las variables en componentes temáticos para una mejor gestión y análisis.

**Criterios de Aceptación:**
- [ ] Puedo crear componentes de riesgo (Académico, Familiar, Económico, etc.)
- [ ] Debo especificar nombre y descripción
- [ ] Puedo asignar variables a componentes
- [ ] Puedo crear reportes por componente
- [ ] La estructura es flexible y personalizable

**Notas Técnicas:**
- Crear endpoint POST `/api/componentes-riesgo`
- Relación 1:N entre componente y variables

---

### US-018: Actualizar Variable de Riesgo
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 2

**Descripción:**
Como administrador, quiero actualizar la configuración de variables (descripción, peso, estado).

**Criterios de Aceptación:**
- [ ] Puedo editar variables existentes
- [ ] No puedo cambiar el nombre de una variable
- [ ] Puedo cambiar el peso y componente
- [ ] Puedo desactivar variables antiguas
- [ ] Los cambios afectan futuros cálculos

**Notas Técnicas:**
- Crear endpoint PUT `/api/variables-riesgo/:id`

---

### US-019: Definir Umbrales de Riesgo
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como administrador, quiero definir los umbrales que activan alertas para cada nivel de riesgo.

**Criterios de Aceptación:**
- [ ] Puedo definir rangos de puntajes para cada nivel: BAJO, MEDIO, ALTO, CRÍTICO
- [ ] Debo especificar puntaje mínimo y máximo de cada rango
- [ ] Puedo asignar un color a cada nivel
- [ ] Los rangos no deben solaparse
- [ ] Un estudiante activa alerta automática al superar el umbral

**Notas Técnicas:**
- Crear endpoint POST/PUT `/api/niveles-riesgo`
- Validar que los rangos no se solapen

---

## 📝 Registro de Valores y Alertas

### US-020: Registrar Valor de Variable
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 2

**Descripción:**
Como docente/psicoorientador, quiero registrar el valor de una variable para un estudiante para que el sistema pueda calcular su nivel de riesgo.

**Criterios de Aceptación:**
- [ ] Puedo ingresar un valor (0-100) para cada variable por estudiante
- [ ] Debo poder registrar múltiples variables en una sesión
- [ ] Puedo agregar observaciones sobre el valor registrado
- [ ] El sistema registra automáticamente quién registró y cuándo
- [ ] Después de registrar, se calcula automáticamente el riesgo
- [ ] Si el riesgo supera umbral, se genera una alerta

**Notas Técnicas:**
- Crear endpoint POST `/api/valores-variables`
- Calcular riesgo después de cada registro
- Generar alerta si necesario

---

### US-021: Ver Historial de Valores
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 2

**Descripción:**
Como docente, quiero ver el historial de valores registrados para un estudiante para analizar su evolución en el tiempo.

**Criterios de Aceptación:**
- [ ] Puedo ver todos los valores registrados para un estudiante
- [ ] Puedo filtrar por variable, período de tiempo
- [ ] Se muestra gráficos de tendencia
- [ ] Puedo comparar evolución de múltiples variables
- [ ] Puedo exportar datos en Excel

**Notas Técnicas:**
- Crear endpoint GET `/api/estudiantes/:id/valores-variables`
- Implementar gráficos
- Permitir exportación

---

### US-022: Generar Alerta Automática
**Rol:** Sistema  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 2

**Descripción:**
Como sistema, quiero generar alertas automáticamente cuando el riesgo de un estudiante supera un umbral crítico.

**Criterios de Aceptación:**
- [ ] Cuando se registra un valor que causa que el riesgo suba de umbral, se genera una alerta
- [ ] La alerta incluye: estudiante, variable que la causó, nivel de riesgo, fecha
- [ ] Se notifica a los usuarios relevantes (Psicoorientador, Coordinador)
- [ ] Las alertas se marcan como "activas" hasta que se cierren manualmente
- [ ] El cálculo se hace en tiempo real

**Notas Técnicas:**
- Crear lógica de generación de alertas
- Enviar notificaciones
- Registrar fecha de creación

---

### US-023: Gestionar Alertas
**Rol:** Psicoorientador, Administrador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 2

**Descripción:**
Como psicoorientador, quiero ver, revisar y cerrar alertas de riesgo para mantener un seguimiento organizado.

**Criterios de Aceptación:**
- [ ] Puedo ver todas las alertas activas de mis estudiantes
- [ ] Puedo ver alertas por filtro: nivel de riesgo, fecha, estudiante
- [ ] Puedo ver el detalle de cada alerta (causa, historial)
- [ ] Puedo marcar una alerta como revisada
- [ ] Puedo cerrar una alerta con observaciones
- [ ] Se mantiene historial de alertas cerradas
- [ ] Recibo notificaciones de nuevas alertas

**Notas Técnicas:**
- Crear endpoint GET/PUT `/api/alertas`
- Implementar notificaciones
- Audit trail de cambios

---

### US-024: Ver Dashboard de Alertas
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 3

**Descripción:**
Como psicoorientador, quiero ver un dashboard con un resumen de alertas para tener una visión global del estado de riesgo de los estudiantes.

**Criterios de Aceptación:**
- [ ] Se muestra cantidad de alertas por nivel (Bajo, Medio, Alto, Crítico)
- [ ] Se muestra cantidad de alertas activas y cerradas
- [ ] Se muestra gráfico de evolución de alertas en el tiempo
- [ ] Se listan los estudiantes con mayor riesgo
- [ ] Se muestra comparativa entre cursos/grados
- [ ] Puedo acceder a detalles desde el dashboard

**Notas Técnicas:**
- Crear endpoint GET `/api/dashboard/alertas`
- Implementar gráficos con Chart.js
- Optimizar para rendimiento

---

## 🎯 Intervenciones

### US-025: Crear Intervención
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 3

**Descripción:**
Como psicoorientador/docente, quiero crear una intervención para un estudiante con riesgo para documentar las acciones que se realizarán para prevenire la deserción.

**Criterios de Aceptación:**
- [ ] Puedo crear intervenciones para estudiantes con alertas
- [ ] Debo seleccionar: tipo (Académica, Familiar, Psicológica, etc.), descripción detallada
- [ ] Se puede vincular a una alerta específica
- [ ] El estado inicial es "PENDIENTE"
- [ ] Registro automático de creador y fecha
- [ ] Puedo agregar observaciones iniciales

**Notas Técnicas:**
- Crear endpoint POST `/api/intervenciones`
- Validar que el estudiante tenga alerta activa

---

### US-026: Cambiar Estado de Intervención
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 3

**Descripción:**
Como psicoorientador, quiero actualizar el estado de una intervención a medida que avanza.

**Criterios de Aceptación:**
- [ ] Puedo cambiar el estado a: EN_PROCESO, COMPLETADA, NO_COMPLETADA, CANCELADA
- [ ] Cada cambio registra fecha y quién lo hizo
- [ ] Puedo agregar observaciones en cada cambio
- [ ] Al completar, puede adjuntar resultados/evaluación
- [ ] Se registra el historial completo de cambios

**Notas Técnicas:**
- Crear endpoint PUT `/api/intervenciones/:id/estado`
- Validar transiciones válidas de estado

---

### US-027: Ver Historial de Intervenciones
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 3

**Descripción:**
Como psicoorientador, quiero ver el historial completo de intervenciones de un estudiante para evaluar la efectividad.

**Criterios de Aceptación:**
- [ ] Puedo ver todas las intervenciones de un estudiante
- [ ] Se muestran filtradas por: estado, tipo, período de tiempo
- [ ] Puedo ver detalles de cada intervención (creador, cambios de estado, observaciones)
- [ ] Se muestra un análisis de efectividad por tipo de intervención
- [ ] Puedo exportar reportes de intervenciones

**Notas Técnicas:**
- Crear endpoint GET `/api/estudiantes/:id/intervenciones`
- Incluir historial de cambios

---

### US-028: Asignar Responsable de Intervención
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 3

**Descripción:**
Como psicoorientador, quiero asignar intervenciones a diferentes miembros del equipo para distribuir responsabilidades.

**Criterios de Aceptación:**
- [ ] Puedo asignar una intervención a un usuario específico
- [ ] El usuario asignado recibe notificación
- [ ] Se registra quién la asignó y cuándo
- [ ] Puedo reasignar si es necesario
- [ ] Se puede dejar sin asignar para que sea vista como grupal

**Notas Técnicas:**
- Crear endpoint PUT `/api/intervenciones/:id/asignar`
- Enviar notificaciones

---

## 📈 Reportes y Análisis

### US-029: Generar Reporte de Riesgo por Estudiante
**Rol:** Docente, Psicoorientador, Administrador  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 4

**Descripción:**
Como docente, quiero generar un reporte detallado del riesgo de un estudiante para compartir con padres/tutores o en reuniones.

**Criterios de Aceptación:**
- [ ] Puedo generar reporte en PDF o Excel
- [ ] El reporte incluye: datos personales, valores de variables, gráficos de tendencia
- [ ] Se muestran alertas generadas
- [ ] Se muestran intervenciones realizadas
- [ ] Se incluye análisis de evolución del riesgo
- [ ] Puedo agregar observaciones personales
- [ ] Puedo descargar e imprimir

**Notas Técnicas:**
- Crear endpoint GET `/api/reportes/estudiante/:id`
- Generar PDF con pdfkit o similar
- Permitir múltiples formatos

---

### US-030: Generar Reporte por Curso/Grado
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 4

**Descripción:**
Como coordinador, quiero generar un reporte a nivel de curso/grado para analizar patrones de riesgo.

**Criterios de Aceptación:**
- [ ] Puedo generar reporte por curso o por grado
- [ ] Se muestra cantidad de estudiantes por nivel de riesgo
- [ ] Se muestran variables más frecuentes de riesgo
- [ ] Se incluye comparativa con períodos anteriores
- [ ] Se muestran gráficos de distribución
- [ ] Se pueden exportar en PDF/Excel
- [ ] Puedo permitir acceso a docentes y padres

**Notas Técnicas:**
- Crear endpoint GET `/api/reportes/curso/:id`
- Generar gráficos comparativos

---

### US-031: Generar Reporte General de la Institución
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Muy Alta  
**Sprint:** Sprint 4

**Descripción:**
Como administrador, quiero generar un reporte general de la institución para presentar a directiva y tomar decisiones estratégicas.

**Criterios de Aceptación:**
- [ ] Se muestra resumen de riesgo por grado/curso
- [ ] Se muestran evoluciones mensuales/trimestrales
- [ ] Se incluye análisis de efectividad de intervenciones
- [ ] Se muestran indicadores clave (tasa de alertas, tasa de intervención, etc.)
- [ ] Se comparan el período actual con años anteriores
- [ ] Se generan recomendaciones automáticas

**Notas Técnicas:**
- Crear endpoint GET `/api/reportes/institucion`
- Análisis estadístico avanzado
- Benchmarking con datos históricos

---

### US-032: Exportar Datos para Análisis Externo
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 4

**Descripción:**
Como administrador, quiero exportar datos del sistema en formatos estándar para análisis estadísticos externos.

**Criterios de Aceptación:**
- [ ] Puedo exportar datos en CSV, Excel, JSON
- [ ] Puedo seleccionar qué variables/estudiantes incluir
- [ ] Se respetan restricciones de privacidad
- [ ] Se puede automatizar exportaciones periódicas
- [ ] Se genera hash de seguridad para verificar integridad

**Notas Técnicas:**
- Crear endpoint GET `/api/exportar/datos`
- Implementar múltiples formatos
- Medidas de seguridad

---

### US-033: Ver Dashboard General
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Muy Alta  
**Sprint:** Sprint 3

**Descripción:**
Como administrador, quiero ver un dashboard ejecutivo con KPIs y tendencias principales del sistema.

**Criterios de Aceptación:**
- [ ] Se muestran KPIs principales: estudiantes monitoreados, alertas activas, intervenciones en curso
- [ ] Se muestran gráficos de tendencia del últime período (mes, trimestre, año)
- [ ] Se muestran alertas más recientes
- [ ] Se muestran cursos/grados con mayor riesgo
- [ ] Se muestran variables más frecuentes
- [ ] Es responsive y se actualiza automáticamente
- [ ] Puedo navegar a reportes detallados desde el dashboard

**Notas Técnicas:**
- Crear endpoint GET `/api/dashboard`
- Optimizar queries para rendimiento
- Implementar WebSockets para actualización en tiempo real (opcional)

---

### US-034: Generar Análisis Predictivo
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐ Baja (Fase 2)  
**Complejidad:** ⚙️ Muy Alta  
**Sprint:** Sprint 5+

**Descripción:**
Como administrador, quiero que el sistema prediga los estudiantes en riesgo de deserción basado en tendencias históricas.

**Criterios de Aceptación:**
- [ ] El sistema analiza historial de variables
- [ ] Genera predicciones de riesgo futuro
- [ ] Las predicciones muestran nivel de confianza
- [ ] Se pueden establecer alertas predictivas
- [ ] Se actualiza con nueva información
- [ ] Se comparan predicciones con resultados reales

**Notas Técnicas:**
- Implementar modelo de ML
- Usar librerías como TensorFlow.js o Python backend
- Validar precisión del modelo

---

## 🔐 Autenticación y Seguridad

### US-035: Iniciar Sesión
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 1

**Descripción:**
Como usuario, quiero iniciar sesión con mi email y contraseña para acceder al sistema.

**Criterios de Aceptación:**
- [ ] Puedo acceder a la página de login
- [ ] Ingreso email y contraseña
- [ ] Se valida credenciales globales
- [ ] Acceso denegado si credenciales incorrectas
- [ ] Bloqueo temporal después de 3 intentos fallidos
- [ ] Se registra cada inicio de sesión
- [ ] Se genera token de sesión

**Notas Técnicas:**
- Crear endpoint POST `/api/auth/login`
- Implementar JWT tokens
- Encriptar contraseñas con bcrypt
- Rate limiting

---

### US-036: Recuperar Contraseña
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 2

**Descripción:**
Como usuario, quiero poder recuperar mi contraseña si la olvido.

**Criterios de Aceptación:**
- [ ] Puedo solicitar recuperación de contraseña
- [ ] Ingreso mi email
- [ ] Recibo un email con enlace de recuperación
- [ ] El enlace es válido por 24 horas
- [ ] Puedo establecer nueva contraseña desde el enlace
- [ ] Se registra el cambio

**Notas Técnicas:**
- Crear endpoint POST `/api/auth/recuperar-contrasena`
- Generar tokens únicos con expiración
- Enviar emails

---

### US-037: Cerrar Sesión
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐⭐⭐ Crítica  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 1

**Descripción:**
Como usuario, quiero cerrar sesión para terminar mi session.

**Criterios de Aceptación:**
- [ ] Puedo hacer logout desde cualquier página
- [ ] Se invalida el token
- [ ] Se registra la hora de logout
- [ ] Redirect a página de login
- [ ] Se limpia datos de sesión

**Notas Técnicas:**
- Crear endpoint POST `/api/auth/logout`
- Invalidar token

---

## 📱 Experiencia de Usuario

### US-038: Vista Responsiva para Móvil
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 4

**Descripción:**
Como usuario, quiero acceder al sistema desde mi teléfono móvil con buena experiencia.

**Criterios de Aceptación:**
- [ ] El sitio es responsive en móviles
- [ ] Los formularios son fáciles de usar
- [ ] Las tablas se adaptan adecuadamente
- [ ] Los gráficos son visibles
- [ ] Los tiempos de carga son rápidos
- [ ] Funciona en iOS y Android

**Notas Técnicas:**
- Implementar diseño mobile-first
- Optimizar imágenes
- Minimizar CSS/JS

---

### US-039: Modo Oscuro
**Rol:** Todos  
**Prioridad:** ⭐⭐ Baja  
**Complejidad:** ⚙️ Baja  
**Sprint:** Sprint 5

**Descripción:**
Como usuario, quiero poder cambiar a modo oscuro para facilitar la lectura en ambientes oscuros.

**Criterios de Aceptación:**
- [ ] Puedo activar/desactivar modo oscuro
- [ ] La preferencia se guarda
- [ ] Todos los componentes se adaptan
- [ ] Buena legibilidad en ambos modos
- [ ] Se respeta la preferencia del sistema

**Notas Técnicas:**
- Usar CSS variables
- LocalStorage para preferencias
- Respeta prefers-color-scheme

---

### US-040: Notificaciones en Tiempo Real
**Rol:** Todos  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Alta  
**Sprint:** Sprint 4

**Descripción:**
Como usuario, quiero recibir notificaciones en tiempo real de eventos importantes del sistema.

**Criterios de Aceptación:**
- [ ] Recibo notificaciones de nuevas alertas
- [ ] Recibo notificaciones de cambios en intervenciones asignadas
- [ ] Puedo ver historial de notificaciones
- [ ] Puedo configurar qué notificaciones recibo
- [ ] Las notificaciones incluyen sonido/vibración

**Notas Técnicas:**
- Implementar WebSockets o Server-Sent Events
- Centro de notificaciones
- Preferencias de notificación

---

## 🔄 Integración y Datos

### US-041: Importar Estudiantes desde CSV
**Rol:** Administrador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 3

**Descripción:**
Como administrador, quiero importar un listado de estudiantes desde un archivo CSV para carga masiva.

**Criterios de Aceptación:**
- [ ] Puedo descargar template de CSV
- [ ] Puedo seleccionar archivo CSV con estudiantes
- [ ] Se valida el formato del archivo
- [ ] Se muestra resumen de registros a importar
- [ ] Se detectan duplicados
- [ ] Se importan registros válidos
- [ ] Se reportan errores

**Notas Técnicas:**
- Crear endpoint POST `/api/importar/estudiantes`
- Validar formato CSV
- Transacción para importación

---

### US-042: Integración con SIS (Student Information System)
**Rol:** Administrador  
**Prioridad:** ⭐⭐ Baja (Fase 2)  
**Complejidad:** ⚙️ Muy Alta  
**Sprint:** Sprint 6+

**Descripción:**
Como administrador, quiero sincronizar automáticamente datos del SIS de la institución.

**Criterios de Aceptación:**
- [ ] Se pueden conectar al SIS de la institución
- [ ] Se sincroniza lista de estudiantes
- [ ] Se sincroniza información de cursos/grados
- [ ] Los cambios se aplican automáticamente
- [ ] Se mantiene historial de cambios

**Notas Técnicas:**
- Implementar API adapter pattern
- WebHooks para cambios
- Manejo de conflictos

---

## 📧 Comunicaciones

### US-043: Enviar Notificación a Acudientes
**Rol:** Docente, Psicoorientador  
**Prioridad:** ⭐⭐⭐⭐ Alta  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 4

**Descripción:**
Como docente, quiero notificar a los acudientes sobre alertas o intervenciones del estudiante.

**Criterios de Aceptación:**
- [ ] Puedo enviar mensaje a acudientes del estudiante
- [ ] Puedo usar template de mensajes predefinidos
- [ ] Se puede enviar por email o SMS (si está configurado)
- [ ] Se registra quién envió y cuándo
- [ ] Los acudientes pueden responder

**Notas Técnicas:**
- Crear endpoint POST `/api/notificaciones/acudientes`
- Integración email/SMS
- Templates personalizables

---

### US-044: Generar Documentos Comunicación Formal
**Rol:** Administrador, Psicoorientador  
**Prioridad:** ⭐⭐⭐ Normal  
**Complejidad:** ⚙️ Media  
**Sprint:** Sprint 4

**Descripción:**
Como psicoorientador, quiero generar documentos formales de comunicación a acudientes sobre el estado del estudiante.

**Criterios de Aceptación:**
- [ ] Se pueden usar templates pre-diseñados
- [ ] Se genera documento en PDF
- [ ] Incluye datos del estudiante, nivel de riesgo, recomendaciones
- [ ] Puedo personalizar el contenido
- [ ] Se mantiene copia en el sistema
- [ ] Puedo generar en lote para múltiples estudiantes

**Notas Técnicas:**
- Crear endpoint POST `/api/documentos/comunicacion`
- Template engine para personalizacion
- PDF generation

---

## 🎓 Versión Final y Referencias

**Documento creado:** 28 de marzo de 2026  
**Total de Historias de Usuario:** 44  
**Distribución por Rol:**
- Administrador: 18 US
- Docente: 12 US  
- Psicoorientador: 14 US
- Sistema: 2 US
- Todos: 8 US

**Distribución por Prioridad:**
- ⭐⭐⭐⭐⭐ Crítica: 14 US
- ⭐⭐⭐⭐ Alta: 18 US
- ⭐⭐⭐ Normal: 10 US
- ⭐⭐ Baja: 2 US

**Distribución por Sprint (estimado):**
- Sprint 1: 8 US (Fundación)
- Sprint 2: 8 US (Datos de Riesgo)
- Sprint 3: 10 US (Intervenciones y Reportes Básicos)
- Sprint 4: 12 US (Reportes Avanzados y UX)
- Sprint 5+: 6 US (Mejoras y Fase 2)

---

## 📌 Próximos Pasos

1. **Sprint Planning:** Desglosar historias en tasks técnicas
2. **Estimación:** Asignar story points a cada historia
3. **Dependencias:** Identificar historias bloqueantes
4. **Aceptación:** Validar criterios con stakeholders
5. **Backlog Refinement:** Priorizar en sprints

---

## 📝 Notas

- Las historias están ordenadas por módulo/funcionalidad
- Las historias críticas están en sprints tempranos
- Se sugiere usar Agile/Scrum para desarrollo
- Cada historia debe tener tests de aceptación
- Se recomienda feedback constante con stakeholders
