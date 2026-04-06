# 🚀 GUÍA DE INTEGRACIÓN BACKEND + FRONTEND

**Proyecto:** Sistema de Prevención de Deserción Escolar  
**Fecha:** 24 de Marzo de 2026  
**Version:** 1.0.0 - Integración Completa

---

## 📋 TABLA DE CONTENIDOS

1. [Estructura del Proyecto](#estructura-del-proyecto)
2. [Requisitos Previos](#requisitos-previos)
3. [Instalación y Configuración](#instalación-y-configuración)
4. [Ejecutar la Aplicación](#ejecutar-la-aplicación)
5. [Guía de Uso](#guía-de-uso)
6. [Endpoints Disponibles](#endpoints-disponibles)
7. [Solución de Problemas](#solución-de-problemas)

---

## 📁 ESTRUCTURA DEL PROYECTO

```
proyecto/
├── backend/                              # API REST con NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/                     # Autenticación JWT
│   │   │   ├── usuarios/                 # Gestión de usuarios
│   │   │   ├── instituciones/            # Instituciones educativas
│   │   │   ├── estudiantes/              # Registro de estudiantes
│   │   │   ├── academica/                # Grados, cursos, años
│   │   │   ├── riesgo/                   # Variables y componentes
│   │   │   ├── alertas/                  # Sistema de alertas
│   │   │   ├── intervenciones/           # Registro de intervenciones
│   │   │   └── reportes/                 # ⭐ NUEVO: Reportes y dashboard
│   │   ├── main.ts                       # Punto de entrada
│   │   └── app.module.ts                 # Módulo principal
│   ├── prisma/
│   │   ├── schema.prisma                 # Esquema BD
│   │   └── seed.ts                       # Datos iniciales
│   ├── .env                              # Variables de entorno
│   └── package.json
│
└── Frontend/                             # Interfaz web con HTML/Bootstrap
    ├── src/
    │   ├── landing.html                  # ⭐ NUEVA: Landing page
    │   ├── dashboard.html                # ⭐ NUEVO: Dashboard principal
    │   ├── signin.html                   # ⭐ ACTUALIZADA: Login mejorado
    │   ├── pages/                        # ⭐ NUEVA: Páginas adicionales
    │   ├── components/                   # ⭐ NUEVA: Componentes reutilizables
    │   ├── js/
    │   │   ├── services/
    │   │   │   └── api.service.js        # ⭐ NUEVO: Integración con API
    │   │   ├── utils/                    # ⭐ NUEVA: Funciones auxiliares
    │   │   ├── main.js
    │   │   └── sidebar.js
    │   └── assets/
    ├── vite.config.js
    └── package.json
```

---

## ✅ REQUISITOS PREVIOS

### Backend
- **Node.js** 18+ (verificar: `node --version`)
- **npm** o **yarn** (verificar: `npm --version`)
- **PostgreSQL** 12+ (instalado localmente)
- **Git** (opcional, pero recomendado)

### Frontend
- **Node.js** 18+
- **npm** o **yarn**

### Sistema Operativo
- Windows 10+ / macOS / Linux
- Terminal o PowerShell

---

## 🔧 INSTALACIÓN Y CONFIGURACIÓN

### PASO 1: Clonar/Descargar el Proyecto

```bash
# Si usas Git
git clone <url-repositorio>
cd proyecto

# Si descargas ZIP
# Extrae el archivo y navega a la carpeta del proyecto
```

### PASO 2: Configurar Backend

```bash
# Navegar a carpeta backend
cd backend

# Instalar dependencias
npm install

# Crear archivo .env (si no existe)
copy .env.example .env

# Editar .env con tus credenciales
DATABASE_URL=postgresql://postgres:12345678@localhost:5432/inapp_db
CORS_ORIGIN=http://localhost:5173,http://localhost:3000
JWT_SECRET=tu_clave_super_secreta_desarrollo
PORT=3000
NODE_ENV=development
```

### PASO 3: Configurar Base de Datos

```bash
# Desde la carpeta backend

# Sincronizar esquema con PostgreSQL
npx prisma db push

# Llenar datos iniciales
npx prisma db seed
```

### PASO 4: Configurar Frontend

```bash
# Navegar a carpeta Frontend (en otra terminal)
cd Frontend

# Instalar dependencias
npm install

# Configurar puerto (opcional, editar vite.config.js si es necesario)
```

---

## 🎮 EJECUTAR LA APLICACIÓN

### Opción 1: Dos Terminales (Recomendado)

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```
✅ Backend disponible en: `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
```
✅ Frontend disponible en: `http://localhost:5173` (o el puerto que asigne Vite)

### Opción 2: Una Terminal (Secuencial)

```bash
# Terminal 1 - Iniciar Backend
cd backend
npm run start:dev

# Esperar a que diga "🚀 Servidor ejecutándose..."

# Terminal 2 (abrir nueva) - Iniciar Frontend
cd Frontend
npm run dev
```

### Verificar que funciona:

1. Abre navegador en `http://localhost:5173`
2. Deberías ver la **Landing Page**
3. Presiona "Iniciar Sesión"
4. Usa las credenciales de prueba:
   - **Email:** `admin@institucion.edu.co`
   - **Password:** `admin123`
5. ¡Deberías ver el Dashboard!

---

## 📖 GUÍA DE USO

### 1️⃣ Landing Page
**URL:** `http://localhost:5173/src/landing.html` (o raíz `/`)

- Página de bienvenida
- Información del sistema
- Botones de acceso (Iniciar Sesión)
- Características destacadas

### 2️⃣ Login/Autenticación
**URL:** `http://localhost:5173/src/signin.html`

- Ingresa con email y contraseña
- Se almacena en `localStorage`
- Token JWT válido por 7 días

**Credenciales de Prueba:**
```
Email: admin@institucion.edu.co
Password: admin123
```

### 3️⃣ Dashboard Principal
**URL:** `http://localhost:5173/src/dashboard.html` (automática después de login)

**Contiene:**
- 📊 4 Tarjetas de estadísticas principales
- 📈 4 Gráficos interactivos
  - Distribución por grado
  - Alertas por nivel de riesgo
  - Intervenciones por tipo
  - Evolución de alertas (7 días)
- 📋 Tabla de estudiantes en riesgo crítico

### 4️⃣ Navegación Lateral
Desde el dashboard:
- 🏠 Dashboard
- 👨‍🎓 Estudiantes
- 🔴 Alertas
- 📋 Intervenciones
- 📄 Reportes
- ⚙️ Configuración
- 🚪 Cerrar Sesión

---

## 🔌 ENDPOINTS DISPONIBLES

### Autenticación
```
POST   /api/v1/auth/login              # Iniciar sesión
```

### Usuarios
```
GET    /api/v1/usuarios                # Obtener todos los usuarios
GET    /api/v1/usuarios/:id            # Obtener usuario específico
POST   /api/v1/usuarios                # Crear usuario
PUT    /api/v1/usuarios/:id            # Actualizar usuario
DELETE /api/v1/usuarios/:id            # Eliminar usuario
```

### Reportes (⭐ NUEVOS)
```
GET    /api/v1/reportes/estadisticas   # Estadísticas generales
GET    /api/v1/reportes/distribucion-grados    # Estudiantes por grado
GET    /api/v1/reportes/alertas        # Alertas por nivel riesgo
GET    /api/v1/reportes/riesgo-critico # Estudiantes en riesgo crítico
GET    /api/v1/reportes/intervenciones # Intervenciones por tipo
GET    /api/v1/reportes/componentes-riesgo    # Componentes de riesgo
GET    /api/v1/reportes/evolucion-alertas     # Evolución (7 días)
GET    /api/v1/reportes/dashboard      # Dashboard COMPLETO (todos los datos)
```

### Instituciones
```
GET    /api/v1/instituciones
GET    /api/v1/instituciones/:id
POST   /api/v1/instituciones
PUT    /api/v1/instituciones/:id
DELETE /api/v1/instituciones/:id
```

### Estudiantes
```
GET    /api/v1/estudiantes
GET    /api/v1/estudiantes/:id
POST   /api/v1/estudiantes
PUT    /api/v1/estudiantes/:id
DELETE /api/v1/estudiantes/:id
```

### Más Módulos
- Académica (grados, cursos, años)
- Riesgo (componentes, variables)
- Alertas
- Intervenciones

---

## 🛠️ SOLUCIÓN DE PROBLEMAS

### ❌ Error: "Cannot find module 'node_modules/@nestjs/core'"

```bash
cd backend
npm install
```

### ❌ Error: "Port 3000 is already in use"

```bash
# Cambiar puerto en backend/.env
PORT=3001

# O matar el proceso
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>
```

### ❌ Error: "Connection refused to database"

Verifica:
1. PostgreSQL está corriendo
2. Credenciales en `.env` son correctas
3. Base de datos `inapp_db` existe
4. Puerto 5432 es el correcto

```bash
# Crear DB si no existe (Windows)
psql -U postgres -c "CREATE DATABASE inapp_db;"
```

### ❌ Error: "Token inválido o expirado"

```bash
# Borrar token del localStorage
# En consola del navegador:
localStorage.removeItem('token');
localStorage.removeItem('usuario');

# Luego login nuevamente
```

### ❌ Dashboard muestra skeleton/cargando

- Espera unos segundos
- Verifica que backend esté corriendo en terminal 1
- Abre consola (F12) para ver errores
- Verifica CORS_ORIGIN en backend/.env

### ❌ Gráficos no aparecen

1. Verifica que ApexCharts esté cargado (F12 → Network)
2. Verifica que hay datos en la BD (fue ejecutado seed?)
3. Abre consola (F12 → Console) para ver errores

---

## 📞 API SERVICE - USO EN FRONTEND

### Importar el servicio:
```javascript
<script src="./js/services/api.service.js"></script>
```

### Ejemplos de uso:

```javascript
// Login
const user = await apiService.login('email@example.com', 'password');

// Obtener Dashboard
const dashboard = await apiService.obtenerDashboard();

// Obtener Usuarios
const usuarios = await apiService.obtenerUsuarios();

// Obtener Estudiantes en Riesgo
const criticos = await apiService.obtenerEstudiantesRiesgoCritico();

// Logout
apiService.logout();
```

---

## 🔐 Seguridad

- ✅ Contraseñas hasheadas con bcrypt
- ✅ Autenticación con JWT
- ✅ CORS habilitado
- ✅ Token expira cada 7 días
- ✅ Validación de entrada en backend

⚠️ **Para Producción:**
- [ ] Cambiar JWT_SECRET por clave fuerte
- [ ] Usar HTTPS (no HTTP)
- [ ] Configurar CORS específicamente (no `*`)
- [ ] Usar variables de entorno seguras
- [ ] Habilitar HTTPS en base de datos
- [ ] Implementar rate limiting

---

## 📚 Recursos Adicionales

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Bootstrap Documentation](https://getbootstrap.com/docs)
- [ApexCharts Documentation](https://apexcharts.com/docs)
- [Vite Documentation](https://vitejs.dev)

---

## 🎯 Próximos Pasos

### Tareas Completadas ✅
- [x] Backend con módulo de reportes
- [x] Frontend con landing page
- [x] Dashboard principal con gráficos
- [x] Autenticación integrada
- [x] API service para frontend
- [x] Documentación

### Tareas Pendientes 📋
- [ ] Página de Estudiantes (CRUD completo)
- [ ] Página de Alertas
- [ ] Página de Intervenciones
- [ ] Exportación de reportes (PDF/Excel)
- [ ] Notificaciones en tiempo real (WebSockets)
- [ ] Testes automatizados
- [ ] Deploy a producción (Vercel/Heroku)
- [ ] Añadir más visualizaciones

---

## 📞 Soporte

Si tienes problemas:
1. Revisa la sección "Solución de Problemas"
2. Verifica en la consola del navegador (F12)
3. Revisa logs del backend en la terminal
4. Consulta la documentación oficial
5. Contacta al equipo de desarrollo

---

**¡Gracias por usar InApp! 🎉**

*Última actualización: 24 de Marzo de 2026*
