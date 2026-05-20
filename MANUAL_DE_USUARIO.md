---

# UNIVERSIDAD PILOTO DE COLOMBIA SAM
## FACULTAD DE INGENIERÍA — PROGRAMA DE INGENIERÍA DE SISTEMAS

&nbsp;

&nbsp;

# MANUAL DE USUARIO DEL SISTEMA AppMicole

&nbsp;

**Proyecto de grado:**
DISEÑO, DESARROLLO Y DESPLIEGUE DE UN SISTEMA WEB PARA LA CARACTERIZACIÓN Y DETECCIÓN TEMPRANA DEL RIESGO DE DESERCIÓN ESCOLAR MEDIANTE EL ANÁLISIS DE DATOS ACADÉMICOS, SOCIOECONÓMICOS Y CONTEXTUALES EN LA IED MONSEÑOR ALBERTO REYES FONSECA, GUAYABETAL – CUNDINAMARCA. 2026

&nbsp;

**Autores:**
Juan Felipe Rojas Fernández
Karol Gisell Camacho García

&nbsp;

**Docente:**
Ludwing Trujillo Hernandez

&nbsp;

**Girardot – 2026**

---

&nbsp;

---

# TABLA DE CONTENIDO

| Sección | Título | Página |
|---------|--------|--------|
| | INTRODUCCIÓN | 1 |
| 1 | DESCRIPCIÓN GENERAL DEL SISTEMA | 2 |
| 2 | DESCRIPCIÓN DE LAS OPCIONES DEL MENÚ | 4 |
| 2.1 | Inicio – Panel Principal (Dashboard) | 4 |
| 2.2 | Estudiantes | 4 |
| 2.3 | Instituciones | 5 |
| 2.4 | Alertas | 5 |
| 2.5 | Observaciones | 5 |
| 2.6 | Usuarios | 6 |
| 2.7 | Riesgo | 6 |
| 2.8 | Reportes | 6 |
| 2.9 | Asistencias | 7 |
| 2.10 | Cuestionarios | 7 |
| 3 | DESCRIPCIÓN Y FUNCIONALIDAD DE LAS PANTALLAS DEL SISTEMA | 8 |
| 3.1 | Pantalla de Inicio de Sesión | 8 |
| 3.2 | Pantalla de Registro de Usuario | 9 |
| 3.3 | Panel Principal – Inicio (Dashboard) | 10 |
| 3.4 | Módulo de Gestión de Estudiantes | 11 |
| 3.5 | Módulo de Gestión de Instituciones | 14 |
| 3.6 | Módulo de Alertas de Riesgo | 15 |
| 3.7 | Módulo de Observaciones | 17 |
| 3.8 | Módulo de Gestión de Usuarios | 19 |
| 3.9 | Módulo de Configuración de Riesgo | 21 |
| 3.10 | Módulo de Reportes y Análisis | 23 |
| 3.11 | Módulo de Registro de Asistencias | 25 |
| 3.12 | Módulo de Cuestionarios | 27 |
| 4 | DESCRIPCIÓN DE LOS REPORTES DEL SISTEMA | 30 |
| 4.1 | Reporte de Estadísticas Generales | 30 |
| 4.2 | Reporte de Distribución de Riesgo | 30 |
| 4.3 | Reporte de Alertas Activas | 31 |
| 4.4 | Reporte de Asistencia por Estudiante | 31 |
| 4.5 | Reporte de Resultados de Cuestionarios | 31 |
| 5 | INTERPRETACIÓN DE MENSAJES Y ERRORES | 32 |
| 5.1 | Mensajes Informativos | 32 |
| 5.2 | Mensajes de Advertencia | 33 |
| 5.3 | Mensajes de Error | 33 |
| 6 | PROCEDIMIENTO A SEGUIR EN CASO DE FALLOS | 35 |
| 6.1 | Fallos durante el inicio de sesión | 35 |
| 6.2 | Fallos en la carga de información | 35 |
| 6.3 | Errores al guardar o actualizar registros | 36 |
| 6.4 | Cierre inesperado de sesión | 36 |
| 6.5 | Cuándo contactar al administrador del sistema | 36 |
| | GLOSARIO | 38 |
| | ANEXOS | 40 |
| | REFERENCIAS | 41 |

---

&nbsp;

# INTRODUCCIÓN

El presente documento constituye el **Manual de Usuario del Sistema AppMicole**, instrumento técnico elaborado con el propósito de orientar a los usuarios finales en la correcta utilización del aplicativo web diseñado para la caracterización y detección temprana del riesgo de deserción escolar en la IED Monseñor Alberto Reyes Fonseca, ubicada en el municipio de Guayabetal, Cundinamarca.

Un manual de usuario es un documento guía que describe, de manera clara y ordenada, el conjunto de funcionalidades de un sistema informático, así como los pasos que el usuario debe seguir para ejecutar cada proceso disponible en la aplicación. Su finalidad es garantizar que cualquier persona con el perfil adecuado pueda operar el sistema de forma autónoma, sin necesidad de contar con conocimientos especializados en desarrollo de software o en tecnologías de la información.

## Importancia del manual para el usuario final

La correcta apropiación de una herramienta tecnológica depende, en gran medida, de que sus usuarios cuenten con orientación suficiente para sacar provecho de todas sus funcionalidades. Este manual facilita el proceso de adaptación al sistema, reduce los errores operativos, agiliza la ejecución de tareas cotidianas y sirve como referencia permanente ante situaciones de duda.

## Alcance del documento

Este manual cubre la totalidad de las pantallas, módulos y funcionalidades disponibles en el sistema AppMicole en su versión 1.0.0. El documento explica el uso de las siguientes funcionalidades: inicio de sesión, gestión de estudiantes, instituciones, alertas, observaciones, usuarios, componentes y variables de riesgo, reportes analíticos, registro de asistencias y cuestionarios de caracterización socioeconómica.

Este documento **no cubre** aspectos relativos a la instalación, configuración del servidor, administración de la base de datos ni procesos de despliegue técnico. Estos temas se encuentran documentados en el manual técnico del sistema.

## Perfil del usuario al que está dirigido

El presente manual está dirigido a los siguientes perfiles de usuario:

- **Docentes**: personal académico encargado de registrar asistencias, observaciones y realizar seguimiento a los estudiantes a su cargo.
- **Psicoorientadores**: profesionales responsables de gestionar alertas, aplicar cuestionarios de caracterización y coordinar intervenciones de apoyo.
- **Administradores**: usuarios con pleno acceso al sistema, encargados de la configuración general, la gestión de usuarios y la supervisión de todos los módulos.

El lector no requiere conocimientos avanzados en tecnología para comprender el contenido de este manual. Se asume únicamente familiaridad básica con el uso de navegadores de internet y dispositivos computacionales.

## Contenido del manual

El manual se estructura en seis secciones principales: descripción general del sistema, descripción de las opciones del menú, descripción detallada de las pantallas, descripción de los reportes, interpretación de mensajes y errores, y procedimientos ante fallos. Al final se incluye un glosario de términos, sección de anexos y referencias bibliográficas.

---

&nbsp;

# 1. DESCRIPCIÓN GENERAL DEL SISTEMA

## 1.1 Nombre del sistema

**AppMicole** — Sistema Web para la Caracterización y Detección Temprana del Riesgo de Deserción Escolar.

## 1.2 Objetivo principal

AppMicole tiene como objetivo principal proveer a los docentes, psicoorientadores y directivos de la IED Monseñor Alberto Reyes Fonseca, con sede en Guayabetal, Cundinamarca, de una herramienta tecnológica que les permita identificar oportunamente a los estudiantes con mayor probabilidad de abandonar sus estudios, con el fin de activar mecanismos de intervención temprana que contribuyan a reducir la deserción escolar en la institución.

## 1.3 Problema o necesidad que resuelve

La deserción escolar es una problemática compleja que involucra factores académicos, socioeconómicos, familiares y contextuales. En muchas instituciones educativas públicas, la detección de estos factores se realiza de manera tardía, informal o poco sistemática, lo que limita la efectividad de las acciones de intervención. AppMicole responde a esta necesidad centralizando el registro, análisis y seguimiento de los indicadores asociados al riesgo de deserción, permitiendo tomar decisiones informadas y oportunas.

## 1.4 Procesos generales que soporta

El sistema soporta los siguientes procesos institucionales:

1. **Registro y seguimiento de estudiantes**: Almacenamiento de información personal, académica y socioeconómica de cada estudiante matriculado.
2. **Registro de asistencia**: Control diario de la asistencia de los estudiantes a clases.
3. **Gestión de alertas de riesgo**: Generación y seguimiento de alertas cuando un estudiante presenta indicadores que superan umbrales definidos de riesgo.
4. **Registro de observaciones**: Documentación de acciones, intervenciones u observaciones realizadas a un estudiante por parte del personal docente.
5. **Configuración de variables de riesgo**: Definición de los componentes y variables que el sistema utiliza para calcular el nivel de riesgo de cada estudiante.
6. **Cuestionarios de caracterización**: Aplicación de cuestionarios socioeconómicos y contextuales que aportan información valiosa para el análisis de riesgo.
7. **Generación de reportes**: Visualización gráfica y en tabla de estadísticas e indicadores del sistema, orientados a la toma de decisiones.
8. **Administración de usuarios**: Creación y gestión de cuentas de acceso con distintos niveles de privilegio.

## 1.5 Tipo de sistema

AppMicole es un **aplicativo web** al que se accede a través de un navegador de internet (Google Chrome, Microsoft Edge, Mozilla Firefox o equivalentes). No requiere instalación adicional en el equipo del usuario. Funciona en dispositivos de escritorio, portátiles y, parcialmente, en dispositivos móviles con pantalla responsiva.

## 1.6 Perfil general del usuario

El sistema está diseñado para ser utilizado por tres tipos de usuarios, que difieren en el nivel de acceso y las funciones disponibles:

| Rol | Descripción | Acceso |
|-----|-------------|--------|
| **ADMINISTRADOR** | Gestión completa del sistema, usuarios, instituciones y configuración de riesgo | Total |
| **PSICOORIENTADOR** | Gestión de alertas, cuestionarios, observaciones y reportes | Amplio |
| **DOCENTE** | Registro de asistencias, observaciones de estudiantes a su cargo y consulta de alertas | Básico/Intermedio |

## 1.7 Requisitos mínimos para usar el sistema

Para utilizar AppMicole el usuario requiere:

- Dispositivo con acceso a internet (computador de escritorio, portátil o tableta).
- Navegador web actualizado (Google Chrome versión 90 o superior recomendado).
- Credenciales de acceso (correo electrónico y contraseña) suministradas por el administrador del sistema.
- Conexión a internet estable durante la sesión de trabajo.

[NOTA] El sistema no almacena información de trabajo fuera de línea. Siempre se requiere conexión activa a internet para utilizar cualquier funcionalidad.

---

&nbsp;

# 2. DESCRIPCIÓN DE LAS OPCIONES DEL MENÚ

El menú de navegación principal de AppMicole se encuentra ubicado en la parte superior de todas las pantallas del sistema, una vez el usuario ha iniciado sesión. Contiene las siguientes opciones, visibles en la barra horizontal de navegación:

## 2.1 Inicio – Panel Principal (Dashboard)

- **Ubicación en el menú**: Primera opción, identificada como "Inicio".
- **Función principal**: Presenta un resumen ejecutivo del estado del sistema con indicadores clave: número total de estudiantes registrados, alertas activas, intervenciones realizadas e instituciones vinculadas. Incluye accesos rápidos a todos los módulos.
- **Relación con otros módulos**: Sirve de punto de entrada a todos los demás módulos del sistema. Las estadísticas que muestra se alimentan en tiempo real de los datos registrados en los módulos de estudiantes, alertas, intervenciones e instituciones.
- **Restricciones de acceso**: Disponible para todos los roles (Administrador, Psicoorientador, Docente).

## 2.2 Estudiantes

- **Ubicación en el menú**: Segunda opción, identificada como "Estudiantes".
- **Función principal**: Permite registrar, consultar, editar y eliminar los datos de los estudiantes vinculados a la institución educativa. Incluye información personal, académica, nivel de riesgo calculado y datos de acudientes.
- **Relación con otros módulos**: Es el módulo central del sistema; los módulos de alertas, asistencias, observaciones y cuestionarios dependen de los estudiantes registrados aquí.
- **Restricciones de acceso**: Todos los roles pueden consultar estudiantes. La creación, edición y eliminación están restringidas a los roles Administrador y Psicoorientador.

## 2.3 Instituciones

- **Ubicación en el menú**: Tercera opción, identificada como "Instituciones".
- **Función principal**: Permite registrar y administrar la información general de la institución educativa o instituciones vinculadas al sistema, incluyendo nombre, municipio, departamento y datos de contacto.
- **Relación con otros módulos**: Los estudiantes y usuarios del sistema están asociados a una institución. Sin una institución registrada no es posible crear usuarios funcionales.
- **Restricciones de acceso**: Solo disponible para el rol Administrador.

## 2.4 Alertas

- **Ubicación en el menú**: Cuarta opción, identificada como "Alertas".
- **Función principal**: Visualiza y gestiona las alertas de riesgo generadas para los estudiantes del sistema, clasificadas por nivel (ALTO, MEDIO, BAJO). Permite revisar el detalle de cada alerta, marcarla como atendida o activar una intervención.
- **Relación con otros módulos**: Las alertas se generan a partir de los valores registrados en las variables de riesgo del módulo Riesgo y se asocian directamente a un estudiante.
- **Restricciones de acceso**: Todos los roles pueden visualizar alertas. Solo Administradores y Psicoorientadores pueden gestionarlas (resolverlas, asignarlas o cerrarlas).

## 2.5 Observaciones

- **Ubicación en el menú**: Quinta opción, identificada como "Observaciones" (también denominada "Intervenciones" en versiones anteriores del sistema).
- **Función principal**: Permite registrar y consultar las observaciones y acciones de seguimiento realizadas a cada estudiante, clasificadas por tipo (Académica, Psicológica, Familiar, Social, Económica, Convivencia) y estado de seguimiento.
- **Relación con otros módulos**: Cada observación está vinculada a un estudiante específico del módulo de Estudiantes. Puede originarse como consecuencia de una alerta registrada en el módulo de Alertas.
- **Restricciones de acceso**: Docentes pueden crear y consultar observaciones de sus estudiantes. Psicoorientadores y Administradores tienen acceso completo.

## 2.6 Usuarios

- **Ubicación en el menú**: Sexta opción, identificada como "Usuarios".
- **Función principal**: Permite al administrador crear, editar y eliminar cuentas de usuario del sistema, asignar roles y asociar cada usuario a una institución.
- **Relación con otros módulos**: Los usuarios creados en este módulo son quienes acceden al sistema. El rol asignado determina las funcionalidades disponibles para cada persona.
- **Restricciones de acceso**: Exclusivo para el rol Administrador.

## 2.7 Riesgo

- **Ubicación en el menú**: Séptima opción, identificada como "Riesgo".
- **Función principal**: Permite definir y administrar los **componentes de riesgo** (categorías de análisis como Académico, Familiar, Socioeconómico) y las **variables de riesgo** (indicadores específicos como inasistencias, bajo rendimiento, situación económica), incluyendo el peso ponderado de cada variable en el cálculo del puntaje de riesgo.
- **Relación con otros módulos**: La configuración realizada en este módulo afecta directamente el cálculo del nivel de riesgo de los estudiantes y la generación de alertas.
- **Restricciones de acceso**: Exclusivo para los roles Administrador y Psicoorientador.

## 2.8 Reportes

- **Ubicación en el menú**: Octava opción, identificada como "Reportes".
- **Función principal**: Presenta gráficos interactivos y tablas estadísticas que consolidan la información del sistema: distribución de estudiantes por nivel de riesgo, evolución de alertas, porcentajes de asistencia y resultados de cuestionarios. Permite filtrar la información por institución, año lectivo y periodo de fechas. Admite exportación de datos.
- **Relación con otros módulos**: Consolida datos de todos los módulos del sistema.
- **Restricciones de acceso**: Disponible para todos los roles con variaciones en los filtros disponibles según el nivel de acceso.

## 2.9 Asistencias

- **Ubicación en el menú**: Novena opción, identificada como "Asistencias".
- **Función principal**: Permite registrar la asistencia diaria de los estudiantes por curso, marcando a cada estudiante como Presente o Ausente. Incluye también la consulta del historial de asistencia individual.
- **Relación con otros módulos**: El historial de inasistencias de un estudiante es una de las variables de riesgo que puede alimentar el cálculo del nivel de riesgo en el módulo de Riesgo.
- **Restricciones de acceso**: Docentes, Psicoorientadores y Administradores pueden registrar asistencias. La consulta del historial está disponible para todos los roles.

## 2.10 Cuestionarios

- **Ubicación en el menú**: Décima opción, identificada como "Cuestionarios".
- **Función principal**: Permite crear, gestionar y aplicar cuestionarios de caracterización socioeconómica y contextual a los estudiantes. Incluye la visualización de respuestas y análisis gráfico de resultados por pregunta.
- **Relación con otros módulos**: Los resultados de los cuestionarios aportan información al perfil de riesgo del estudiante y pueden vincularse a los componentes de riesgo configurados en el módulo de Riesgo.
- **Restricciones de acceso**: La creación de cuestionarios corresponde a Administradores y Psicoorientadores. La aplicación a estudiantes puede realizarla cualquier usuario con acceso activo.

---

&nbsp;

# 3. DESCRIPCIÓN Y FUNCIONALIDAD DE LAS PANTALLAS DEL SISTEMA

## 3.1 Pantalla de Inicio de Sesión

[Figura 1. Pantalla de inicio de sesión del sistema AppMicole. Muestra el formulario de acceso con los campos de correo electrónico, contraseña y la opción "Recuérdame", sobre fondo con gradiente azul institucional]

### Descripción general

La pantalla de inicio de sesión es el punto de acceso al sistema AppMicole. Todo usuario debe autenticarse con sus credenciales antes de acceder a cualquier funcionalidad. La pantalla presenta el logotipo del sistema, un formulario de ingreso y un enlace al inicio general de la plataforma.

### Campos presentes

| Campo | Tipo de dato | Obligatorio | Formato esperado |
|-------|-------------|-------------|-----------------|
| Correo Electrónico | Texto (email) | Sí | `usuario@dominio.com` |
| Contraseña | Contraseña (oculta) | Sí | Mínimo 6 caracteres |
| Recuérdame | Casilla de verificación | No | Marcado / No marcado |

### Botones y acciones disponibles

| Botón / Enlace | Acción |
|----------------|--------|
| **Iniciar Sesión** | Envía las credenciales al sistema para validar el acceso |
| **¿Olvidaste?** | Enlace para recuperar contraseña (redirige a soporte administrativo) |
| **Ir a inicio** | Redirige a la página de presentación del sistema sin necesidad de autenticación |

### Flujo normal de uso

1. Abra el navegador de internet e ingrese la dirección URL del sistema: `http://[dirección del servidor]/signin.html`
2. En el campo **Correo Electrónico**, escriba la dirección de correo asociada a su cuenta institucional.
3. En el campo **Contraseña**, escriba su clave de acceso. Los caracteres se ocultan automáticamente por seguridad.
4. Si desea que el sistema recuerde sus credenciales en ese dispositivo, active la casilla **Recuérdame**.
5. Haga clic en el botón **Iniciar Sesión**.
6. Si las credenciales son correctas, el sistema lo redirigirá automáticamente al **Panel Principal (Dashboard)**.

### Validaciones del sistema

- Si el correo electrónico no tiene el formato `nombre@dominio.com`, el campo mostrará el mensaje: *"Por favor ingresa un correo válido."*
- Si la contraseña tiene menos de 6 caracteres, el campo indicará: *"La contraseña debe tener al menos 6 caracteres."*
- Si las credenciales no coinciden con un usuario registrado, el sistema mostrará una alerta roja en la parte superior del formulario.

[IMPORTANTE] Por razones de seguridad, no utilice la opción "Recuérdame" en equipos compartidos o de acceso público.

---

## 3.2 Pantalla de Registro de Usuario

[Figura 2. Pantalla de registro de nuevo usuario. Formulario de creación de cuenta con campos de nombre, apellido, correo, institución, contraseña y confirmación de contraseña]

### Descripción general

Esta pantalla permite a un nuevo usuario del sistema crear su cuenta de acceso. El registro está disponible desde la landing page inicial. Una vez creada la cuenta, el usuario queda activo con el rol predeterminado **DOCENTE**. El Administrador del sistema puede cambiar el rol posteriormente desde el módulo de Usuarios.

### Campos presentes

| Campo | Tipo de dato | Obligatorio | Notas |
|-------|-------------|-------------|-------|
| Nombre | Texto | Sí | Solo letras |
| Apellido | Texto | Sí | Solo letras |
| Correo Electrónico | Email | Sí | Debe ser único en el sistema |
| Institución | Lista desplegable | Sí | Seleccionar la institución asociada |
| Contraseña | Contraseña | Sí | Mínimo 6 caracteres |
| Confirmar Contraseña | Contraseña | Sí | Debe coincidir con el campo anterior |

### Botones y acciones disponibles

| Botón | Acción |
|-------|--------|
| **Crear Cuenta** | Envía el formulario para registrar el nuevo usuario |
| **Iniciar Sesión** | Redirige al formulario de ingreso para usuarios ya registrados |

### Flujo normal de uso

1. Desde la página de presentación, seleccione el botón o enlace de registro.
2. Complete todos los campos del formulario con la información solicitada.
3. Seleccione en la lista desplegable **Institución** la sede a la cual pertenece.
4. Ingrese y confirme su contraseña.
5. Haga clic en **Crear Cuenta**.
6. Si el registro es exitoso, el sistema mostrará un mensaje de confirmación y lo redirigirá automáticamente al panel principal.

[NOTA] Si el correo electrónico ya está registrado en el sistema, se mostrará un mensaje de error indicando que el usuario ya existe. En ese caso, diríjase al formulario de inicio de sesión.

---

## 3.3 Panel Principal – Inicio (Dashboard)

[Figura 3. Panel principal del sistema AppMicole. Sección de bienvenida con degradado azul-verde, tarjetas de estadísticas rápidas (Total Estudiantes, Alertas Activas, Intervenciones, Instituciones) y grilla de acceso rápido a los módulos del sistema]

### Descripción general

El panel principal es la pantalla central del sistema. Muestra en un solo vistazo los indicadores más importantes de la operación del sistema, tales como el total de estudiantes registrados, el número de alertas activas, las observaciones realizadas y las instituciones vinculadas. Incluye una cuadrícula de acceso rápido a todos los módulos disponibles.

### Componentes de la pantalla

| Componente | Descripción |
|-----------|-------------|
| **Encabezado de bienvenida** | Título con gradiente azul-verde con el nombre del sistema y descripción breve |
| **Tarjeta Total Estudiantes** | Número total de estudiantes registrados en el sistema |
| **Tarjeta Alertas Activas** | Número de alertas abiertas o sin resolver |
| **Tarjeta Intervenciones** | Número total de observaciones registradas |
| **Tarjeta Instituciones** | Número de instituciones vinculadas |
| **Cuadrícula de módulos** | Accesos rápidos a cada módulo del sistema con ícono descriptivo |
| **Barra de navegación** | Menú superior con acceso a todos los módulos y botón de cierre de sesión |

### Botones y acciones disponibles

| Elemento | Acción |
|----------|--------|
| Tarjeta de estadística | Al hacer clic redirige al módulo correspondiente |
| Tarjeta de módulo en la grilla | Navega directamente al módulo seleccionado |
| **Salir** (botón en navbar) | Cierra la sesión activa y redirige a la pantalla de inicio de sesión |
| Enlace en la barra de navegación | Accede directamente al módulo indicado |

### Flujo normal de uso

1. Al iniciar sesión, el sistema muestra automáticamente el panel principal.
2. Observe las tarjetas de estadísticas para obtener un resumen rápido del estado actual.
3. Para ingresar a cualquier módulo, haga clic en la tarjeta de la cuadrícula correspondiente o en el enlace del menú superior.

[NOTA] Los valores que aparecen en las tarjetas de estadísticas se actualizan automáticamente cada vez que se carga la página, reflejando el estado real de la base de datos en ese momento.

---

## 3.4 Módulo de Gestión de Estudiantes

[Figura 4. Pantalla de Gestión de Estudiantes. Encabezado azul-verde, controles de búsqueda y filtros de curso e institución, tabla principal con columnas de nombre, curso, nivel de riesgo y botones de acción editar y eliminar]

### Descripción general

Este módulo es el núcleo del sistema. Permite registrar, consultar, actualizar y eliminar la información de los estudiantes vinculados a la institución. Cada fila de la tabla presenta el avatar generado automáticamente con las iniciales del nombre, nombre completo, correo, curso al que pertenece y el nivel de riesgo actual (calculado por el sistema según las variables configuradas).

### Componentes de la pantalla

| Componente | Descripción |
|-----------|-------------|
| **Barra de búsqueda** | Campo de texto para buscar estudiantes por nombre o correo electrónico |
| **Filtro Curso** | Lista desplegable para filtrar por grado y grupo |
| **Filtro Institución** | Lista desplegable para filtrar por sede educativa |
| **Botón Agregar Estudiante** | Abre el formulario de registro de nuevo estudiante |
| **Tabla de estudiantes** | Lista paginada con todos los estudiantes registrados |
| **Indicador de nivel de riesgo** | Etiqueta de color (verde=BAJO, amarillo=MEDIO, rojo=ALTO) |
| **Botones de acción** | Editar (azul), Ver detalles, Eliminar (rojo) por cada fila |

### Campos del formulario de registro / edición de un estudiante

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Nombre | Texto | Sí | Nombre(s) del estudiante |
| Apellido | Texto | Sí | Apellido(s) del estudiante |
| Correo Electrónico | Email | No | Correo del estudiante o acudiente |
| Fecha de Nacimiento | Fecha | No | Formato: AAAA-MM-DD |
| Género | Lista desplegable | No | Masculino, Femenino, Otro |
| Dirección | Texto | No | Lugar de residencia |
| Teléfono | Texto numérico | No | Número de contacto |
| Curso | Lista desplegable | Sí | Grado y grupo al que pertenece |
| Institución | Lista desplegable | Sí | Sede educativa del estudiante |

### Gestión de Acudientes

Desde el detalle de cada estudiante es posible registrar la información del acudiente o responsable legal. Los campos del acudiente son:

| Campo | Tipo de dato | Obligatorio |
|-------|-------------|-------------|
| Nombre del acudiente | Texto | Sí |
| Parentesco | Texto | Sí (ej: Madre, Padre, Tío) |
| Teléfono | Texto numérico | Sí |
| Correo Electrónico | Email | No |

### Botones y acciones disponibles

| Botón | Acción |
|-------|--------|
| **Agregar Estudiante** | Abre el modal/formulario de creación |
| **Editar** (ícono lápiz) | Carga los datos del estudiante en el formulario para modificarlos |
| **Ver Detalles** | Abre un panel lateral o modal con el perfil completo del estudiante |
| **Eliminar** (ícono papelera) | Solicita confirmación y elimina el registro del estudiante |
| **Guardar** (dentro del modal) | Almacena el registro nuevo o los cambios realizados |
| **Cancelar** | Cierra el modal sin guardar cambios |

### Flujo normal de uso — Registro de un nuevo estudiante

1. Haga clic en el botón **Agregar Estudiante** ubicado en la parte superior derecha.
2. Complete los campos del formulario. Los campos marcados como obligatorios deben diligenciarse.
3. Seleccione el **Curso** e **Institución** de las listas desplegables.
4. Haga clic en **Guardar**.
5. El sistema validará los datos y, si son correctos, mostrará el mensaje: *"Estudiante creado correctamente."*
6. El nuevo estudiante aparecerá en la tabla principal.

### Flujo normal de uso — Edición de datos de un estudiante

1. Ubique al estudiante en la tabla usando la barra de búsqueda o los filtros.
2. Haga clic en el botón **Editar** de la fila correspondiente.
3. Modifique los campos necesarios en el formulario.
4. Haga clic en **Guardar** para confirmar los cambios.

### Flujo normal de uso — Eliminación de un estudiante

1. Ubique al estudiante en la tabla.
2. Haga clic en el botón **Eliminar** (ícono papelera, color rojo).
3. El sistema mostrará un cuadro de confirmación: *"¿Está seguro de que desea eliminar este estudiante? Esta acción no se puede deshacer."*
4. Haga clic en **Confirmar** para proceder o en **Cancelar** para abortar la operación.

[IMPORTANTE] La eliminación de un estudiante es una acción permanente. Antes de eliminar un registro, asegúrese de que no existe información asociada relevante (alertas, asistencias, observaciones) que deba conservarse.

---

## 3.5 Módulo de Gestión de Instituciones

[Figura 5. Pantalla de Gestión de Instituciones. Listado de instituciones con nombre, municipio, departamento, y botones de edición y detalle. Formulario de creación con campos geográficos y de contacto]

### Descripción general

Permite al administrador del sistema registrar y mantener actualizada la información de la institución educativa o las sedes vinculadas. La institución es la unidad organizativa a la que se asocian estudiantes y usuarios.

### Campos del formulario de institución

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Nombre de la institución | Texto | Sí | Nombre oficial completo |
| Municipio | Texto | Sí | Municipio de ubicación |
| Departamento | Texto | Sí | Departamento de ubicación |
| Dirección | Texto | No | Dirección física |
| Teléfono | Texto numérico | No | Número de contacto |
| Correo Electrónico | Email | No | Correo institucional |
| Rector / Directivo | Texto | No | Nombre del directivo a cargo |

### Flujo normal de uso — Registro de una institución

1. Desde el módulo de **Instituciones**, haga clic en **Agregar Institución**.
2. Diligencie todos los campos del formulario.
3. Haga clic en **Guardar**.
4. La institución quedará registrada y disponible en los formularios de estudiantes y usuarios.

[NOTA] Para que el sistema funcione correctamente, debe existir al menos una institución registrada antes de crear estudiantes o usuarios.

---

## 3.6 Módulo de Alertas de Riesgo

[Figura 6. Pantalla del módulo de Alertas. Sección de filtros (nivel, estado, estudiante), listado de tarjetas de alerta con franja lateral de color según criticidad (rojo=ALTO, amarillo=MEDIO, verde=BAJO), detalle expandible con información del estudiante, variable de riesgo, fecha y observaciones]

### Descripción general

El módulo de Alertas centraliza todas las notificaciones generadas por el sistema cuando un estudiante supera los umbrales de riesgo definidos en la configuración. Cada alerta está categorizada por nivel de criticidad y muestra el nombre del estudiante, la variable de riesgo involucrada, la fecha de generación y las observaciones disponibles. La franja lateral de color permite identificar visualmente la urgencia de cada caso.

### Componentes de la pantalla

| Componente | Descripción |
|-----------|-------------|
| **Filtro por Nivel** | Lista desplegable: ALTO, MEDIO, BAJO o Todos |
| **Filtro por Estado** | Lista desplegable: Activa, Resuelta, En proceso |
| **Filtro por Estudiante** | Campo de búsqueda por nombre de estudiante |
| **Tarjeta de alerta** | Unidad visual que contiene toda la información de una alerta individual |
| **Franja lateral** | Color que indica el nivel: rojo (ALTO), amarillo (MEDIO), verde (BAJO) |
| **Etiqueta de nivel** | Insignia con el texto del nivel de riesgo |

### Información visible en cada tarjeta de alerta

- Nombre completo del estudiante
- Variable de riesgo que originó la alerta (p. ej. "Inasistencias acumuladas", "Bajo rendimiento académico")
- Nivel de riesgo: ALTO / MEDIO / BAJO
- Componente de riesgo al que pertenece la variable
- Fecha y hora de generación
- Observaciones registradas por el sistema

### Botones y acciones disponibles por alerta

| Botón | Acción |
|-------|--------|
| **Ver Detalles** | Abre un modal con la información completa de la alerta |
| **Marcar como Resuelta** | Cambia el estado de la alerta a "Resuelta" |
| **Crear Observación** | Abre directamente el formulario de nueva observación asociada al estudiante de la alerta |

### Flujo normal de uso — Revisión y gestión de alertas

1. Ingrese al módulo **Alertas** desde la barra de navegación.
2. Utilice los filtros de nivel y estado para acotar la lista según su necesidad.
3. Haga clic en **Ver Detalles** sobre cualquier alerta para obtener información completa del caso.
4. Si el caso ha sido atendido, haga clic en **Marcar como Resuelta** para actualizar el estado.
5. Si la alerta requiere acciones de seguimiento, utilice **Crear Observación** para dejar un registro formal del proceso.

[IMPORTANTE] Las alertas de nivel **ALTO** deben ser revisadas con prioridad y no deben permanecer en estado "Activa" por más de 48 horas sin que se registre alguna acción de seguimiento.

---

## 3.7 Módulo de Observaciones

[Figura 7. Pantalla del módulo de Observaciones. Estadísticas resumidas en tarjetas de color (Total, En Proceso, Completadas, Canceladas), filtros por tipo de observación y estado, tabla de observaciones con columna de estudiante, tipo (con etiqueta de color), descripción resumida, fecha y estado, botones de acción]

### Descripción general

El módulo de Observaciones permite documentar de manera formal cualquier acción de seguimiento, acompañamiento o intervención realizada a un estudiante. Cada registro queda archivado con información del tipo de observación, descripción, notas adicionales y estado de seguimiento. El módulo permite gestionar el ciclo de vida completo de una observación, desde su registro hasta su cierre.

### Tipos de observación disponibles

| Tipo | Color en pantalla | Descripción |
|------|-------------------|-------------|
| ACADÉMICA | Azul | Relacionada con el desempeño o proceso escolar |
| PSICOLÓGICA | Rosa | Relacionada con el estado emocional o mental |
| FAMILIAR | Verde | Relativa a la dinámica familiar del estudiante |
| SOCIAL | Amarillo | Relativa a la interacción social y entorno comunitario |
| ECONÓMICA | Morado | Relacionada con la situación económica del núcleo familiar |
| CONVIVENCIA | Rojo | Relativa a conflictos de convivencia escolar |

### Estados de seguimiento

| Estado | Descripción |
|--------|-------------|
| PENDIENTE | Observación registrada, aún sin acciones de seguimiento |
| EN PROCESO | Se han iniciado acciones de seguimiento |
| COMPLETADA | La situación fue atendida y resuelta satisfactoriamente |
| NO COMPLETADA | No fue posible llevar el caso a resolución |
| CANCELADA | La observación fue anulada por considerarse improcedente |

### Campos del formulario de nueva observación

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Estudiante | Lista desplegable | Sí | Selección del estudiante objeto de la observación |
| Tipo | Lista desplegable | Sí | Categoría de la observación (ver tabla anterior) |
| Descripción | Texto largo | Sí | Descripción detallada de la situación observada |
| Notas adicionales | Texto largo | No | Información de contexto o complementaria |
| Estado | Lista desplegable | Sí | Estado inicial del seguimiento |
| Fecha | Fecha | Automática | Registrada por el sistema en el momento del guardado |

### Flujo normal de uso — Registro de una nueva observación

1. Haga clic en el botón **Nueva Observación** en la parte superior de la pantalla.
2. En el formulario emergente, seleccione el **Estudiante** de la lista desplegable.
3. Seleccione el **Tipo** de observación que corresponda a la situación.
4. Escriba una **Descripción** clara y objetiva de la situación observada.
5. Si cuenta con información adicional relevante, complemente en el campo **Notas adicionales**.
6. Defina el **Estado** inicial de la observación.
7. Haga clic en **Guardar**.
8. El sistema registrará la observación con la fecha y hora actuales.

### Flujo normal de uso — Actualización del estado de una observación

1. Ubique la observación en la tabla utilizando los filtros de tipo y estado.
2. Haga clic en el botón **Editar** de la observación que desea actualizar.
3. Modifique el campo **Estado** según el avance del seguimiento.
4. Actualice la descripción o notas si cuenta con nueva información.
5. Haga clic en **Guardar**.

---

## 3.8 Módulo de Gestión de Usuarios

[Figura 8. Pantalla de Gestión de Usuarios. Tarjetas de resumen (Total Usuarios, Administradores, Docentes, Psicoorientadores), controles de búsqueda y filtro por rol, tabla con avatar, nombre, correo, rol (con distintivo de color) y botones de edición y eliminación]

### Descripción general

Este módulo es de acceso exclusivo para el rol **Administrador**. Permite controlar quiénes tienen acceso al sistema y con qué nivel de privilegios. Desde aquí se crean nuevas cuentas de usuario, se asignan roles, se edita la información de los usuarios existentes y se desactivan o eliminan cuentas.

### Roles del sistema y sus permisos

| Rol | Insignia en pantalla | Descripción |
|-----|---------------------|-------------|
| ADMINISTRADOR | Verde | Acceso completo a todos los módulos y funciones |
| DOCENTE | Azul | Acceso a estudiantes, asistencias, observaciones y alertas (solo lectura) |
| PSICOORIENTADOR | Morado | Acceso a alertas, cuestionarios, observaciones, reportes y configuración de riesgo |

### Campos del formulario de creación / edición de usuario

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Nombre | Texto | Sí | Nombre(s) del usuario |
| Apellido | Texto | Sí | Apellido(s) del usuario |
| Correo Electrónico | Email | Sí | Dirección usada para el inicio de sesión |
| Contraseña | Contraseña | Sí (solo creación) | Mínimo 6 caracteres |
| Rol | Lista desplegable | Sí | ADMINISTRADOR, DOCENTE o PSICOORIENTADOR |
| Institución | Lista desplegable | Sí | Institución a la que pertenece el usuario |

### Botones y acciones disponibles

| Botón | Acción |
|-------|--------|
| **Agregar Usuario** | Abre el formulario de creación de nueva cuenta |
| **Editar** | Permite modificar los datos del usuario seleccionado |
| **Eliminar** | Elimina permanentemente la cuenta del usuario (requiere confirmación) |
| **Guardar** | Confirma los cambios o el nuevo registro |

### Flujo normal de uso — Creación de un nuevo usuario

1. Ingrese al módulo **Usuarios** desde el menú de navegación.
2. Haga clic en **Agregar Usuario**.
3. Complete todos los campos del formulario, incluyendo el **Rol** y la **Institución**.
4. Defina una contraseña temporal que el usuario deberá cambiar en su primer ingreso.
5. Haga clic en **Guardar**.
6. El sistema enviará la confirmación y el nuevo usuario aparecerá en la tabla.

[CONSEJO] Comunique al nuevo usuario sus credenciales de acceso de manera segura y recomiéndele cambiar la contraseña inmediatamente en su primer ingreso al sistema.

---

## 3.9 Módulo de Configuración de Riesgo

[Figura 9. Pantalla de Configuración de Riesgo. Encabezado con gradiente azul-verde. Sección superior de Componentes de Riesgo con tabla de nombre, descripción, peso y botones. Sección inferior de Variables de Riesgo con tabla de nombre, componente asociado, barra de peso visual, tipo de valor y acciones]

### Descripción general

Este módulo permite a los administradores y psicoorientadores definir el modelo de análisis de riesgo que el sistema utilizará para evaluar a cada estudiante. Se organiza en dos subsecciones: **Componentes de Riesgo** (categorías de análisis) y **Variables de Riesgo** (indicadores específicos con peso ponderado).

### 3.9.1 Componentes de Riesgo

Un componente de riesgo es una categoría amplia que agrupa variables relacionadas. Por ejemplo, el componente "Académico" puede agrupar variables como "Promedio de notas", "Inasistencias" y "Repitencia".

#### Campos del formulario de componente

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Nombre del componente | Texto | Sí | Nombre de la categoría (ej: Académico, Familiar) |
| Descripción | Texto | No | Explicación del alcance del componente |
| Peso del componente (%) | Número | Sí | Porcentaje de incidencia en el puntaje global de riesgo |

[IMPORTANTE] La suma total de los pesos de todos los componentes activos debe ser igual a 100%. Si no se cumple esta condición, el cálculo de riesgo puede arrojar resultados incorrectos.

### 3.9.2 Variables de Riesgo

Una variable de riesgo es un indicador medible que alimenta el puntaje de un componente. Por ejemplo, la variable "Número de inasistencias en el mes" pertenece al componente "Académico" y tiene un peso dentro de ese componente.

#### Campos del formulario de variable

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Nombre de la variable | Texto | Sí | Nombre del indicador (ej: Inasistencias mensuales) |
| Componente asociado | Lista desplegable | Sí | Componente al que pertenece la variable |
| Peso de la variable (%) | Número | Sí | Porcentaje de incidencia dentro del componente |
| Umbral de alerta | Número | Sí | Valor a partir del cual se genera una alerta |

### Flujo normal de uso — Creación de un componente de riesgo

1. En el módulo **Riesgo**, ubique la sección **Componentes de Riesgo**.
2. Complete el campo de **Nombre del componente** y escriba el **Peso** asignado.
3. Haga clic en el botón **Agregar**.
4. El componente aparecerá en la tabla inferior.

### Flujo normal de uso — Creación de una variable de riesgo

1. En la misma pantalla, ubique la sección **Variables de Riesgo**.
2. Seleccione el **Componente** al que pertenece la nueva variable.
3. Escriba el **Nombre de la variable** y su **Peso**.
4. Defina el **Umbral de alerta**.
5. Haga clic en el botón **Agregar**.

---

## 3.10 Módulo de Reportes y Análisis

[Figura 10. Pantalla de Reportes. Sección superior con tarjetas de estadísticas (total estudiantes, alertas activas, intervenciones, cuestionarios). Sección de controles de filtro por institución, año lectivo y rango de fechas. Gráfico de barras de distribución de riesgo, gráfico de torta de tipos de observaciones]

### Descripción general

El módulo de Reportes consolida la información del sistema y la presenta mediante gráficos interactivos y tablas estadísticas. Su propósito es apoyar la toma de decisiones institucionales con base en datos actualizados sobre el estado de los estudiantes, las alertas, las asistencias y los resultados de los cuestionarios.

### Componentes de la pantalla

| Componente | Descripción |
|-----------|-------------|
| **Tarjetas de resumen** | Indicadores clave numéricos: total estudiantes, alertas activas, intervenciones, cuestionarios aplicados |
| **Panel de filtros** | Permite acotar los datos por institución, año lectivo y rango de fechas |
| **Gráfico de distribución de riesgo** | Barras que muestran la cantidad de estudiantes en cada nivel de riesgo (ALTO, MEDIO, BAJO) |
| **Gráfico de evolución de alertas** | Línea temporal que muestra la evolución de las alertas por mes o semana |
| **Gráfico de tipos de observaciones** | Torta con la distribución porcentual de observaciones por tipo |
| **Tabla de estudiantes de mayor riesgo** | Lista de los estudiantes con puntaje de riesgo más elevado |
| **Botón de exportación** | Descarga los datos visualizados en formato CSV o PDF |

### Filtros disponibles

| Filtro | Tipo | Descripción |
|--------|------|-------------|
| Institución | Lista desplegable | Filtra todos los indicadores por sede educativa |
| Año lectivo | Lista desplegable | Selecciona el año académico de análisis |
| Fecha inicio | Selector de fecha | Límite inferior del rango de análisis |
| Fecha fin | Selector de fecha | Límite superior del rango de análisis |

### Flujo normal de uso — Consulta de reportes

1. Ingrese al módulo **Reportes** desde la barra de navegación.
2. Aplique los filtros de su interés: seleccione la **Institución**, el **Año lectivo** y el **Rango de fechas**.
3. Los gráficos se actualizarán automáticamente mostrando los datos del periodo seleccionado.
4. Pase el cursor sobre los elementos de los gráficos (barras, segmentos de torta) para ver los valores exactos en un recuadro emergente.
5. Si desea exportar la información, haga clic en el botón **Exportar** y seleccione el formato deseado.

[CONSEJO] Para obtener reportes periódicos, defina siempre el mismo tipo de filtros y rango de fechas. Esto facilitará la comparación entre periodos consecutivos.

---

## 3.11 Módulo de Registro de Asistencias

[Figura 11. Pantalla de Registro de Asistencias. Tarjetas estadísticas de asistencia del día (Total, Presentes, Ausentes). Panel de filtros para selección de curso, institución y fecha. Tabla con nombre del estudiante, estado (toggle Presente/Ausente con fondo diferenciado) e historial de asistencia con insignias de color]

### Descripción general

El módulo de Asistencias permite al docente registrar diariamente la asistencia de los estudiantes por curso. La interfaz ofrece un mecanismo visual de selección mediante botones de alternancia (toggle) que indican si el estudiante estuvo **Presente** (verde) o **Ausente** (rojo) en el día de registro. El sistema acumula el historial de asistencia de cada estudiante.

### Componentes de la pantalla

| Componente | Descripción |
|-----------|-------------|
| **Tarjeta Total** | Número total de estudiantes en el curso seleccionado |
| **Tarjeta Presentes** | Número de estudiantes marcados como presentes en la jornada actual |
| **Tarjeta Ausentes** | Número de estudiantes marcados como ausentes en la jornada actual |
| **Filtro Curso** | Selección del grado y grupo para registrar asistencia |
| **Filtro Institución** | Selección de la sede educativa |
| **Selector de Fecha** | Permite registrar asistencia para una fecha específica |
| **Tabla de asistencia** | Lista de estudiantes del curso con el control de Presente/Ausente |
| **Historial** | Visualización del historial de asistencias anteriores de un estudiante |

### Botones de alternancia (Toggle de asistencia)

Cada estudiante en la tabla dispone de dos botones para marcar su asistencia del día:

| Botón | Estado | Color |
|-------|--------|-------|
| **Presente** | Activo (relleno verde) | Verde sólido cuando está marcado |
| **Ausente** | Activo (relleno rojo) | Rojo sólido cuando está marcado |

Las filas de estudiantes ausentes presentan fondo rosa suave y una línea lateral roja para identificación visual inmediata.

### Flujo normal de uso — Registro de asistencia diaria

1. Ingrese al módulo **Asistencias** desde el menú de navegación.
2. Seleccione el **Curso** (grado y grupo) y la **Institución** en los filtros superiores.
3. Si el registro es para el día actual, la fecha se selecciona automáticamente. Para registrar una fecha diferente, utilice el **Selector de Fecha**.
4. Haga clic en el botón **Cargar Estudiantes** o espere a que el sistema los cargue automáticamente.
5. Para cada estudiante en la lista, haga clic en **Presente** o **Ausente** según corresponda.
6. Una vez marcados todos los estudiantes, haga clic en **Guardar Asistencia**.
7. El sistema mostrará un mensaje de confirmación y actualizará las tarjetas de estadísticas.

[NOTA] Si ya existe un registro de asistencia para la fecha y curso seleccionados, el sistema cargará los datos previos y permitirá actualizarlos.

[IMPORTANTE] El registro de asistencias debe realizarse preferiblemente al inicio de la jornada escolar para garantizar la precisión del historial acumulado.

---

## 3.12 Módulo de Cuestionarios

[Figura 12. Pantalla del módulo de Cuestionarios. Sección superior con estadísticas (cuestionarios creados, respuestas registradas). Panel de cuestionarios disponibles en tarjetas con nombre y componente asociado. Modal de aplicación a estudiante con preguntas de respuesta múltiple y botones de selección tipo pill. Vista de análisis con gráficos de torta por pregunta]

### Descripción general

El módulo de Cuestionarios permite diseñar, aplicar y analizar instrumentos de caracterización socioeconómica y contextual dirigidos a los estudiantes. Cada cuestionario está compuesto por preguntas de respuesta múltiple, donde cada opción puede estar marcada como indicadora de riesgo. Los resultados se visualizan mediante gráficos interactivos que facilitan el análisis comparativo entre estudiantes.

### Componentes de la pantalla

| Componente | Descripción |
|-----------|-------------|
| **Tarjetas de estadísticas** | Número de cuestionarios creados, respuestas registradas, cuestionarios activos |
| **Panel de filtros** | Filtra cuestionarios por componente de riesgo asociado |
| **Tabla de cuestionarios** | Lista de todos los instrumentos disponibles con su nombre y componente asociado |
| **Modal de aplicación** | Interfaz para aplicar un cuestionario a un estudiante seleccionado |
| **Panel de análisis** | Gráficos de torta por cada pregunta, mostrando la distribución de respuestas |

### Campos para la creación de un cuestionario

| Campo | Tipo de dato | Obligatorio | Descripción |
|-------|-------------|-------------|-------------|
| Nombre del cuestionario | Texto | Sí | Título identificador del instrumento |
| Componente de riesgo | Lista desplegable | Sí | Componente al que aporta la información |
| Descripción | Texto | No | Propósito del cuestionario |
| Preguntas | Texto + opciones | Sí | Mínimo una pregunta con opciones de respuesta |

### Configuración de preguntas

Cada pregunta se define con los siguientes atributos:

| Atributo | Descripción |
|----------|-------------|
| Texto de la pregunta | Enunciado claro y comprensible para el estudiante |
| Opciones de respuesta | Mínimo dos opciones por pregunta |
| Marcar opción como riesgo | Indica que esa respuesta es un indicador de factor de riesgo |

### Flujo normal de uso — Aplicación de un cuestionario a un estudiante

1. En la tabla de cuestionarios, ubique el instrumento que desea aplicar.
2. Haga clic en el botón **Aplicar** de la fila correspondiente.
3. En el modal emergente, seleccione el **Estudiante** al que se aplicará el cuestionario desde la lista desplegable.
4. Para cada pregunta, seleccione la opción de respuesta que corresponde a la situación del estudiante haciendo clic sobre el botón de opción correspondiente. El botón seleccionado cambiará de color para indicar que fue elegido.
5. Una vez respondidas todas las preguntas, haga clic en **Enviar Respuestas**.
6. El sistema registrará las respuestas y actualizará el perfil de riesgo del estudiante si alguna respuesta corresponde a un indicador de riesgo.

### Flujo normal de uso — Consulta de análisis de resultados

1. Desde la tabla de cuestionarios, haga clic en el botón **Ver Análisis** del cuestionario de interés.
2. El sistema mostrará un panel con gráficos de torta para cada pregunta.
3. Cada gráfico presenta la distribución de respuestas entre todos los estudiantes que completaron ese cuestionario.
4. Las opciones marcadas como indicadoras de riesgo se distinguen visualmente con un borde o color diferenciado.

---

&nbsp;

# 4. DESCRIPCIÓN DE LOS REPORTES DEL SISTEMA

## 4.1 Reporte de Estadísticas Generales

- **Nombre**: Resumen Estadístico del Sistema
- **Objetivo**: Ofrecer una visión consolidada e inmediata del estado general del sistema en un periodo de tiempo determinado.
- **Información que contiene**: Total de estudiantes registrados, número de alertas activas, total de observaciones realizadas, cuestionarios aplicados y porcentaje de asistencia general.
- **Filtros disponibles**: Institución, año lectivo.
- **Formato de salida**: Tarjetas numéricas en pantalla. Exportable a CSV mediante el botón de descarga.
- **Utilidad para la toma de decisiones**: Permite a directivos y docentes evaluar de manera rápida si los indicadores del sistema se encuentran dentro de rangos esperados y detectar variaciones inusuales que requieran atención.

## 4.2 Reporte de Distribución de Riesgo

- **Nombre**: Distribución de Estudiantes por Nivel de Riesgo
- **Objetivo**: Mostrar cuántos estudiantes se encuentran en cada categoría de riesgo (BAJO, MEDIO, ALTO) en un periodo determinado.
- **Información que contiene**: Número y porcentaje de estudiantes por nivel de riesgo, desglosados por curso, grado o institución según los filtros aplicados.
- **Filtros disponibles**: Institución, año lectivo, rango de fechas.
- **Formato de salida**: Gráfico de barras y gráfico de torta interactivos en pantalla. Exportable a CSV o PDF.
- **Utilidad para la toma de decisiones**: Facilita identificar si hay concentración inusual de estudiantes en niveles de riesgo elevado en cursos específicos, lo que puede motivar revisiones curriculares, estrategias de acompañamiento psicosocial o reportes a la dirección.

## 4.3 Reporte de Alertas Activas

- **Nombre**: Informe de Alertas de Riesgo Activas
- **Objetivo**: Listar y cuantificar las alertas que aún no han sido resueltas, clasificadas por nivel de criticidad.
- **Información que contiene**: Nombre del estudiante, variable de riesgo que originó la alerta, nivel (ALTO/MEDIO/BAJO), fecha de generación y tiempo transcurrido sin atención.
- **Filtros disponibles**: Nivel de alerta, institución, rango de fechas.
- **Formato de salida**: Tabla en pantalla. Exportable a CSV.
- **Utilidad para la toma de decisiones**: Permite al psicoorientador o coordinador académico priorizar los casos que requieren atención inmediata según la criticidad y el tiempo sin respuesta.

## 4.4 Reporte de Asistencia por Estudiante

- **Nombre**: Historial de Asistencia Individual
- **Objetivo**: Mostrar el registro histórico de asistencia y ausencias de un estudiante específico o del curso completo en un periodo definido.
- **Información que contiene**: Nombre del estudiante, fechas de presencia y ausencia, porcentaje total de asistencia, número acumulado de inasistencias.
- **Filtros disponibles**: Estudiante, curso, institución, rango de fechas.
- **Formato de salida**: Tabla con insignias de color (verde=Presente, rojo=Ausente) en pantalla. Exportable a CSV.
- **Utilidad para la toma de decisiones**: Permite identificar patrones de ausentismo reiterado que son indicadores tempranos de riesgo de deserción y que deben desencadenar acciones de contacto con el acudiente o intervención del psicoorientador.

## 4.5 Reporte de Resultados de Cuestionarios

- **Nombre**: Análisis de Respuestas de Cuestionarios de Caracterización
- **Objetivo**: Presentar la distribución de respuestas por pregunta en los cuestionarios aplicados, identificando qué porcentaje de estudiantes marcó opciones catalogadas como indicadores de riesgo.
- **Información que contiene**: Nombre del cuestionario, pregunta por pregunta con la distribución de respuestas en valores absolutos y porcentajes, porcentaje de respuestas de riesgo por pregunta.
- **Filtros disponibles**: Cuestionario, institución, curso, rango de fechas de aplicación.
- **Formato de salida**: Gráficos de torta por pregunta en pantalla.
- **Utilidad para la toma de decisiones**: Ayuda a identificar tendencias socioeconómicas o contextuales del estudiantado que, de forma agregada, pueden explicar patrones de riesgo a nivel institucional y orientar políticas de apoyo focalizadas.

---

&nbsp;

# 5. INTERPRETACIÓN DE MENSAJES Y ERRORES

El sistema AppMicole muestra diferentes tipos de mensajes al usuario durante la ejecución de las operaciones. A continuación se describen los más frecuentes, con su causa probable y la acción recomendada.

## 5.1 Mensajes Informativos (color verde)

Estos mensajes aparecen en un recuadro verde en la parte superior de la pantalla e indican que una operación se ha ejecutado correctamente.

---

**Mensaje:** "Estudiante creado correctamente."
**Causa:** El formulario fue diligenciado correctamente y el registro se guardó en la base de datos.
**Acción:** Ninguna. El proceso fue exitoso. Puede continuar con la siguiente tarea.

---

**Mensaje:** "Observación guardada exitosamente."
**Causa:** El formulario de nueva observación fue completado y almacenado correctamente.
**Acción:** Ninguna. Verifique que el registro aparece en la tabla de observaciones.

---

**Mensaje:** "Sesión iniciada correctamente."
**Causa:** Las credenciales de acceso son válidas y el usuario fue autenticado.
**Acción:** Ninguna. El sistema lo redirigirá automáticamente al panel principal.

---

**Mensaje:** "Cambios guardados."
**Causa:** La información editada en un formulario fue almacenada exitosamente.
**Acción:** Ninguna. Los datos actualizados se reflejarán en la tabla o listado correspondiente.

---

**Mensaje:** "Registro eliminado."
**Causa:** El usuario confirmó la eliminación de un registro y el sistema lo procesó correctamente.
**Acción:** Ninguna. El elemento ya no aparecerá en el listado.

---

## 5.2 Mensajes de Advertencia (color amarillo)

Estos mensajes aparecen en un recuadro amarillo o naranja e indican que hay una situación que requiere atención del usuario antes de continuar.

---

**Mensaje:** "Este campo es obligatorio."
**Causa:** Se intentó guardar un formulario dejando vacío un campo requerido.
**Acción:** Complete el campo señalado con la información correspondiente antes de volver a intentar guardar.

---

**Mensaje:** "Por favor ingresa un correo válido."
**Causa:** El campo de correo electrónico contiene caracteres inválidos o no tiene el formato requerido (`nombre@dominio.com`).
**Acción:** Corrija el campo de correo electrónico asegurándose de incluir el símbolo `@` y un dominio válido.

---

**Mensaje:** "La contraseña debe tener al menos 6 caracteres."
**Causa:** Se ingresó una contraseña demasiado corta en el formulario de inicio de sesión o de registro.
**Acción:** Escriba una contraseña con 6 o más caracteres.

---

**Mensaje:** "Las contraseñas no coinciden."
**Causa:** Los campos de contraseña y confirmación de contraseña contienen valores diferentes.
**Acción:** Verifique que ambos campos contengan exactamente la misma contraseña y vuelva a intentarlo.

---

**Mensaje:** "No tienes permisos para realizar esta acción."
**Causa:** El usuario autenticado intentó acceder a una funcionalidad que no corresponde a su rol.
**Acción:** Si considera que debería tener acceso a esa funcionalidad, comuníquese con el administrador del sistema para que revise su asignación de rol.

---

## 5.3 Mensajes de Error (color rojo)

Estos mensajes aparecen en un recuadro rojo e indican que una operación no pudo completarse debido a un error del sistema o a datos incorrectos.

---

**Mensaje:** "Credenciales incorrectas. Verifique su correo y contraseña."
**Causa:** El correo electrónico ingresado no existe en el sistema, o la contraseña no es correcta.
**Acción:**
1. Verifique que está escribiendo correctamente el correo con el que se registró.
2. Asegúrese de que la tecla "Bloq Mayús" no está activa, ya que las contraseñas distinguen entre mayúsculas y minúsculas.
3. Si no recuerda su contraseña, contacte al administrador del sistema para que restablezca sus credenciales de acceso.

---

**Mensaje:** "El correo electrónico ya está registrado."
**Causa:** Se intentó crear un usuario nuevo con un correo que ya existe en la base de datos del sistema.
**Acción:** Utilice un correo electrónico diferente o verifique si el usuario ya fue creado anteriormente. Si corresponde al mismo usuario, utilice el formulario de inicio de sesión.

---

**Mensaje:** "Error al cargar los datos. Intente de nuevo."
**Causa:** El sistema no pudo establecer comunicación con el servidor o la base de datos en ese momento. Puede ser causado por una pérdida momentánea de conexión a internet.
**Acción:**
1. Verifique que su dispositivo tiene conexión activa a internet.
2. Recargue la página con la tecla `F5` o el botón de recarga del navegador.
3. Si el error persiste, espere unos minutos e inténtelo de nuevo.
4. Si la situación continúa, contacte al administrador técnico del sistema.

---

**Mensaje:** "No fue posible guardar el registro. Verifique los datos ingresados."
**Causa:** Uno o más campos contienen datos con formato incorrecto o existe un conflicto con información ya registrada en el sistema.
**Acción:** Revise todos los campos del formulario, preste atención a los que están resaltados en rojo, corrija los valores incorrectos y vuelva a intentar guardar.

---

**Mensaje:** "Su sesión ha expirado. Por favor inicie sesión nuevamente."
**Causa:** La sesión activa del usuario expiró por inactividad prolongada o por razones de seguridad del sistema.
**Acción:** Haga clic en el enlace para ir al formulario de inicio de sesión, ingrese nuevamente sus credenciales y retome su trabajo. Los datos no guardados al momento del cierre de sesión se habrán perdido.

---

**Mensaje:** "Error 404 – Página no encontrada."
**Causa:** El enlace al que intentó acceder no existe o la dirección URL fue escrita incorrectamente.
**Acción:** Utilice los enlaces del menú de navegación para acceder a las secciones del sistema. No modifique manualmente la dirección URL en el navegador.

---

**Mensaje:** "Error del servidor. Por favor contacte al administrador."
**Causa:** Se produjo un error interno en el servidor de la aplicación.
**Acción:** Anote la hora exacta del error, la pantalla en la que ocurrió y cualquier mensaje adicional visible en pantalla. Contacte al administrador técnico del sistema con esta información.

---

&nbsp;

# 6. PROCEDIMIENTO A SEGUIR EN CASO DE FALLOS

Los fallos en un sistema informático pueden tener distintas causas: problemas de conexión a internet, errores de usuario al ingresar datos, o fallas técnicas en el servidor. A continuación se describen los pasos que debe seguir ante los fallos más frecuentes.

## 6.1 Fallos durante el inicio de sesión

**Síntomas**: El sistema no responde al hacer clic en "Iniciar Sesión", muestra un mensaje de error en rojo o la página no carga.

**Pasos a seguir**:

1. Verifique que su dispositivo tiene conexión activa a internet (intente abrir otra página web de referencia).
2. Compruebe que está escribiendo correctamente el correo electrónico y la contraseña. Tenga en cuenta que las contraseñas distinguen entre mayúsculas y minúsculas.
3. Asegúrese de que el navegador web está actualizado. Se recomienda Google Chrome versión 90 o superior.
4. Limpie el caché del navegador: vaya a **Configuración del navegador → Privacidad y seguridad → Borrar datos de navegación** y seleccione al menos las opciones de caché y cookies.
5. Intente acceder desde otro navegador o dispositivo.
6. Si ninguno de los pasos anteriores soluciona el problema, contacte al administrador del sistema indicándole el mensaje de error recibido y el horario del intento.

## 6.2 Fallos en la carga de información

**Síntomas**: La tabla de un módulo aparece vacía cuando debería tener datos, los gráficos no se generan, o el sistema muestra el mensaje "Error al cargar los datos".

**Pasos a seguir**:

1. Espere 10 segundos y recargue la página con la tecla `F5` o el botón de recarga del navegador.
2. Verifique su conexión a internet.
3. Verifique que los filtros de búsqueda no estén limitando los resultados a un valor que no tiene datos registrados. Restablezca los filtros a sus valores predeterminados.
4. Cierre sesión y vuelva a iniciarla para renovar la autenticación.
5. Si los datos siguen sin cargar después de 5 minutos, el servidor puede estar experimentando una caída temporal. Espere 15 minutos y vuelva a intentarlo.
6. Si el problema persiste por más de 30 minutos, contacte al administrador técnico.

## 6.3 Errores al guardar o actualizar registros

**Síntomas**: Al hacer clic en "Guardar" el formulario no cierra, aparece un mensaje de error en rojo, o los datos modificados no se reflejan en la tabla.

**Pasos a seguir**:

1. Lea detenidamente el mensaje de error para identificar el campo que presenta el problema.
2. Revise que todos los campos obligatorios están completos (los campos vacíos con fondo rojo o borde rojo indican un campo requerido no diligenciado).
3. Verifique que los formatos de datos sean correctos: los campos de fecha deben seguir el formato `AAAA-MM-DD`, los campos de correo deben tener el formato `usuario@dominio.com` y los campos numéricos no deben contener letras.
4. Si los datos parecen correctos y el error persiste, anote los valores que digitó y el mensaje de error, cierre el formulario sin guardar y vuelva a intentarlo.
5. Si el error continúa, contacte al administrador del sistema con la descripción exacta del formulario, los datos ingresados y el mensaje de error recibido.

## 6.4 Cierre inesperado de sesión

**Síntomas**: Estando dentro del sistema, este lo redirige automáticamente a la pantalla de inicio de sesión sin que usted haya solicitado cerrar sesión.

**Pasos a seguir**:

1. Este comportamiento es normal si la sesión estuvo inactiva durante un tiempo prolongado (el sistema cierra sesiones inactivas por razones de seguridad).
2. Ingrese nuevamente sus credenciales para retomar la sesión.
3. [NOTA] Los datos no guardados al momento del cierre de sesión no se recuperarán. Guarde con frecuencia el trabajo en progreso.
4. Si el cierre de sesión ocurre repetidamente sin inactividad, puede ser una señal de un problema de autenticación. Contacte al administrador del sistema.

## 6.5 Cuándo contactar al administrador del sistema

Contacte al administrador técnico del sistema en los siguientes casos:

- El sistema permanece inaccesible por más de 30 minutos.
- Se presentan errores que no se resuelven con ninguno de los pasos descritos en esta sección.
- Necesita restablecer su contraseña de acceso.
- Requiere ajuste en su rol o permisos dentro del sistema.
- Identifica datos incorrectos que no puede corregir desde su perfil de usuario.
- Sospecha que hay un acceso no autorizado a su cuenta.

### Información mínima que debe reportar al administrador

Para agilizar la resolución del problema, incluya siempre la siguiente información en su reporte:

| Dato | Descripción |
|------|-------------|
| **Su nombre y rol** | Para identificar el perfil de usuario afectado |
| **Fecha y hora del fallo** | Exacta o aproximada |
| **Módulo o pantalla** | En qué sección del sistema ocurrió el problema |
| **Acción que realizaba** | Qué estaba haciendo cuando se presentó el fallo |
| **Mensaje de error** | El texto exacto del mensaje en pantalla, si había alguno |
| **Capturas de pantalla** | Si es posible, adjunte una imagen de la pantalla en el momento del error |

[CONSEJO] Registre los errores en el momento en que ocurren. Con el tiempo, los detalles pueden olvidarse y dificultar el diagnóstico técnico.

---

&nbsp;

# GLOSARIO

A continuación se definen los términos técnicos y propios del sistema que aparecen en este manual:

**Acudiente**: Persona mayor de edad que actúa como responsable legal de un estudiante ante la institución educativa. En el sistema se registran sus datos de contacto vinculados al perfil del estudiante.

**Alerta de riesgo**: Notificación generada automáticamente por el sistema cuando el puntaje de riesgo de un estudiante supera el umbral definido para una variable de riesgo. Las alertas se clasifican en niveles ALTO, MEDIO y BAJO.

**Aplicativo web**: Programa informático que se ejecuta a través de un navegador de internet, sin necesidad de instalación en el dispositivo del usuario. AppMicole es un aplicativo web.

**Autenticación**: Proceso mediante el cual el sistema verifica la identidad de un usuario a través de sus credenciales (correo electrónico y contraseña) antes de permitirle el acceso.

**Base de datos**: Sistema organizado de almacenamiento de información que el sistema utiliza para guardar de forma permanente todos los datos registrados: estudiantes, alertas, cuestionarios, asistencias, entre otros.

**Caché del navegador**: Espacio de almacenamiento temporal en el equipo del usuario donde el navegador guarda copias de páginas web para acelerar su carga. En ocasiones puede generar conflictos cuando el sistema se actualiza, por lo que se recomienda limpiarlo periódicamente.

**Componente de riesgo**: Categoría de análisis que agrupa variables de riesgo relacionadas entre sí. Ejemplos: componente Académico, componente Familiar, componente Socioeconómico.

**Credenciales**: Conjunto formado por el correo electrónico y la contraseña que identifican a un usuario ante el sistema y le permiten acceder a sus funcionalidades.

**Cuestionario de caracterización**: Instrumento de recolección de información compuesto por preguntas de respuesta múltiple, orientado a identificar factores socioeconómicos y contextuales que pueden influir en el riesgo de deserción escolar de un estudiante.

**Dashboard**: Tablero de control o panel principal del sistema. Presenta de manera visual y resumida los indicadores clave de la operación del sistema.

**Deserción escolar**: Abandono del proceso educativo antes de que el estudiante finalice el ciclo de formación para el que está matriculado. Es la problemática central que el sistema AppMicole busca contribuir a prevenir.

**DOCENTE**: Rol del sistema asignado al personal académico. Permite acceder a funciones de registro de asistencias, creación de observaciones y consulta de alertas de sus estudiantes.

**JWT (JSON Web Token)**: Mecanismo de autenticación utilizado por el sistema que genera una credencial digital temporal para el usuario después de iniciar sesión, garantizando que los datos transmitidos entre el navegador y el servidor sean seguros.

**Módulo**: Sección funcional del sistema que agrupa operaciones relacionadas. AppMicole tiene módulos de Estudiantes, Alertas, Asistencias, Cuestionarios, entre otros.

**Nivel de riesgo**: Clasificación que el sistema asigna a cada estudiante según el cálculo de sus variables de riesgo. Los niveles son: BAJO (verde), MEDIO (amarillo), ALTO (rojo).

**Observación / Intervención**: Registro formal de una acción de seguimiento, acompañamiento o atención realizada a un estudiante. Las observaciones pueden ser de tipo Académico, Psicológico, Familiar, Social, Económico o de Convivencia.

**PSICOORIENTADOR**: Rol del sistema asignado al profesional de orientación escolar. Tiene acceso a alertas, cuestionarios, observaciones, reportes y configuración de riesgo.

**Rol**: Categoría de acceso que determina qué funcionalidades del sistema puede utilizar un usuario. Los roles disponibles son: ADMINISTRADOR, DOCENTE y PSICOORIENTADOR.

**Toggle**: Elemento de interfaz que permite alternar entre dos estados con un solo clic. En el módulo de Asistencias se utiliza un toggle para marcar a cada estudiante como Presente o Ausente.

**Umbral de alerta**: Valor numérico definido para una variable de riesgo, a partir del cual el sistema genera automáticamente una alerta para ese estudiante. Por ejemplo, si el umbral de inasistencias está en 5, el sistema generará una alerta cuando el estudiante acumule 5 o más ausencias.

**Variable de riesgo**: Indicador específico y medible que contribuye al cálculo del puntaje de riesgo de un estudiante. Ejemplos: número de inasistencias, promedio de calificaciones, situación económica del hogar.

---

&nbsp;

# ANEXOS

## Anexo A – Pantallas del sistema

Las siguientes figuras corresponden a las pantallas principales del sistema AppMicole. Cada figura está identificada con su número y descripción conforme se indicó a lo largo del manual.

[Figura 1. Pantalla de inicio de sesión: formulario de autenticación con campos de correo electrónico, contraseña y casilla "Recuérdame", sobre fondo con gradiente azul institucional y logotipo de AppMicole centrado]

[Figura 2. Pantalla de registro de usuario: formulario de creación de cuenta con campos nombre, apellido, correo electrónico, selector de institución, contraseña y confirmación de contraseña]

[Figura 3. Panel principal (Dashboard): banner de bienvenida con degradado azul-verde, cuatro tarjetas de estadísticas (Estudiantes, Alertas Activas, Intervenciones, Instituciones) y cuadrícula de accesos rápidos a módulos]

[Figura 4. Módulo de Estudiantes: barra de búsqueda y filtros superiores, tabla con columnas de avatar, nombre, correo, curso, nivel de riesgo (insignia de color) y botones de acción]

[Figura 5. Módulo de Instituciones: listado de instituciones registradas con información de municipio, departamento y datos de contacto, botones de creación y edición]

[Figura 6. Módulo de Alertas: sección de filtros (nivel, estado, estudiante), tarjetas de alerta con franja lateral de color según criticidad, información de variable de riesgo, fecha y acciones disponibles]

[Figura 7. Módulo de Observaciones: tarjetas estadísticas de resumen, filtros por tipo y estado, tabla de observaciones con insignias de tipo y estado, botón "Nueva Observación"]

[Figura 8. Módulo de Gestión de Usuarios: tarjetas de conteo por rol, controles de búsqueda y filtro, tabla con avatar, nombre, rol (con insignia de color) y botones de edición y eliminación]

[Figura 9. Módulo de Riesgo: sección de Componentes de Riesgo con tabla y formulario de creación, sección de Variables de Riesgo con barra visual de peso ponderado e insignia de componente asociado]

[Figura 10. Módulo de Reportes: tarjetas de estadísticas generales, panel de filtros, gráfico de barras de distribución de riesgo, gráfico de tipos de observaciones y botones de exportación]

[Figura 11. Módulo de Asistencias: tarjetas de resumen del día, controles de curso/institución/fecha, tabla de asistencia con botones toggle Presente/Ausente, filas de ausentes con fondo rosado y borde rojo]

[Figura 12. Módulo de Cuestionarios: estadísticas superiores, tabla de cuestionarios con insignias de componente, modal de aplicación con botones de selección tipo pill, vista de análisis con gráficos de torta por pregunta]

---

## Anexo B – Credenciales de acceso para prueba inicial

El sistema es suministrado con un usuario administrador predeterminado para la primera configuración. Los datos son:

| Campo | Valor |
|-------|-------|
| Correo electrónico | `admin@appmicole.com` |
| Contraseña | Suministrada por el equipo de implementación |
| Rol | ADMINISTRADOR |

[IMPORTANTE] Por razones de seguridad, cambie inmediatamente la contraseña del usuario administrador predeterminado una vez realizado el despliegue del sistema en el ambiente de producción.

---

## Anexo C – Tabla de roles y permisos detallada

| Módulo / Funcionalidad | ADMINISTRADOR | PSICOORIENTADOR | DOCENTE |
|------------------------|:---:|:---:|:---:|
| Dashboard | ✅ | ✅ | ✅ |
| Ver Estudiantes | ✅ | ✅ | ✅ |
| Crear / Editar Estudiantes | ✅ | ✅ | ❌ |
| Eliminar Estudiantes | ✅ | ❌ | ❌ |
| Gestionar Instituciones | ✅ | ❌ | ❌ |
| Ver Alertas | ✅ | ✅ | ✅ |
| Gestionar Alertas (resolver, asignar) | ✅ | ✅ | ❌ |
| Ver Observaciones | ✅ | ✅ | ✅ |
| Crear / Editar Observaciones | ✅ | ✅ | ✅ |
| Eliminar Observaciones | ✅ | ✅ | ❌ |
| Gestionar Usuarios | ✅ | ❌ | ❌ |
| Configurar Riesgo | ✅ | ✅ | ❌ |
| Ver Reportes | ✅ | ✅ | ✅ (limitado) |
| Exportar Reportes | ✅ | ✅ | ❌ |
| Registrar Asistencias | ✅ | ✅ | ✅ |
| Crear / Aplicar Cuestionarios | ✅ | ✅ | ❌ |
| Ver resultados de Cuestionarios | ✅ | ✅ | ✅ |

---

# REFERENCIAS

1. Instituto Colombiano de Normas Técnicas y Certificación (ICONTEC). *Norma Técnica Colombiana NTC 1486: Documentación. Presentación de tesis, trabajos de grado y otros trabajos de investigación*. Séptima actualización. Bogotá: ICONTEC, 2008.

2. Ministerio de Educación Nacional de Colombia. *Deserción escolar en Colombia: análisis, determinantes y política de acción*. Bogotá: MEN, 2010. Disponible en: https://www.mineducacion.gov.co

3. NestJS Documentation. *NestJS – A progressive Node.js framework*. Versión 10.0.0. Disponible en: https://docs.nestjs.com

4. Prisma. *Prisma ORM Documentation*. Versión 5.22.0. Disponible en: https://www.prisma.io/docs

5. Bootstrap. *Bootstrap v5.3 Documentation*. Disponible en: https://getbootstrap.com/docs/5.3

6. ApexCharts. *ApexCharts.js – Modern & Interactive Open-source Charts*. Versión 5.3.6. Disponible en: https://apexcharts.com

7. PostgreSQL Global Development Group. *PostgreSQL 15 Documentation*. Disponible en: https://www.postgresql.org/docs/15/

8. OWASP Foundation. *OWASP Top 10 – Web Application Security Risks*. 2021. Disponible en: https://owasp.org/www-project-top-ten/

---

*Manual de Usuario versión 1.0.0 — AppMicole*
*Universidad Piloto de Colombia SAM — Facultad de Ingeniería de Sistemas*
*Girardot, 2026*
