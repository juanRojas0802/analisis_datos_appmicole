# 🌐 GUÍA DE HOSTING GRATUITO - AppMicole

**Análisis realizado:** Abril 2026  
**Stack del proyecto:** NestJS + PostgreSQL + Prisma + Frontend estático (Vite/HTML)  
**Docker:** ✅ Dockerfile y docker-compose.yml ya configurados

---

## 🏆 RECOMENDACIÓN: COMBO 100% GRATUITO

```
┌─────────────────────────────────────────────────────────────────┐
│                    ARQUITECTURA RECOMENDADA                      │
│                                                                  │
│  👤 Usuario                                                      │
│     │                                                            │
│     ▼                                                            │
│  ┌──────────┐    HTTPS     ┌──────────────────┐                 │
│  │  Vercel  │◄────────────►│  Render.com      │                 │
│  │(Frontend)│              │  (Backend NestJS)│                 │
│  │  GRATIS  │              │  GRATIS          │                 │
│  └──────────┘              └────────┬─────────┘                 │
│                                     │ PostgreSQL URL             │
│                                     ▼                            │
│                          ┌──────────────────┐                   │
│                          │   Neon Tech      │                   │
│                          │  (PostgreSQL DB) │                   │
│                          │  GRATIS          │                   │
│                          └──────────────────┘                   │
└─────────────────────────────────────────────────────────────────┘
```

| Componente | Servicio | Plan Gratuito | Limitaciones |
|------------|----------|---------------|--------------|
| **Frontend** | [Vercel](https://vercel.com) | Siempre gratis | 100GB bandwidth/mes |
| **Backend**  | [Render](https://render.com) | Free Web Service | Se "duerme" después de 15 min inactivo |
| **Base de datos** | [Neon](https://neon.tech) | 0.5 GB almacenamiento | 1 proyecto, suspende tras 5 días sin uso |

**Costo total: $0/mes** ✅

---

## 📊 ANÁLISIS COMPLETO DE OPCIONES

### OPCIÓN A: Render + Neon + Vercel ⭐ RECOMENDADA

**Por qué es la mejor para este proyecto:**
- ✅ Render soporta Docker nativamente (ya tienes `Dockerfile`)
- ✅ Neon es el mejor PostgreSQL gratuito (compatible con Prisma al 100%)
- ✅ Vercel es el mejor hosting de sitios estáticos
- ✅ Todo configurado con variables de entorno
- ⚠️ Render en plan free "duerme" el servidor (cold start ~30 seg)

---

### OPCIÓN B: Railway ⭐ ALTERNATIVA SIMPLE

```
┌──────────────────────────────────┐
│  Railway.app                     │
│  ├─ Backend NestJS (Docker)      │
│  └─ PostgreSQL integrado         │
│                                  │
│  + Vercel (Frontend)             │
└──────────────────────────────────┘
```

| Aspecto | Detalle |
|---------|---------|
| **Crédito gratuito** | $5 USD/mes (≈ 500 horas de ejecución) |
| **PostgreSQL** | Incluido en el mismo proyecto |
| **Docker** | Soporte nativo |
| **Deploy** | Push a GitHub → deploy automático |
| **Ideal para** | Proyectos académicos / demos |

**Ventaja vs Render:** No hay "cold start", el servidor siempre activo mientras haya crédito.

---

### OPCIÓN C: Oracle Cloud Free Tier ⭐ MÁS ROBUSTO

```
Oracle Cloud Always Free:
- 2 VMs ARM (4 OCPUs, 24 GB RAM) - SIEMPRE GRATIS
- 200 GB almacenamiento
- PostgreSQL (Autonomous Database, 20 GB)
```

| Aspecto | Detalle |
|---------|---------|
| **Costo** | $0 para siempre |
| **Recursos** | 4 OCPUs, 24 GB RAM (muy generoso) |
| **Base de datos** | PostgreSQL gestionado 20 GB |
| **Complejidad** | Alta (requiere configuración de servidor) |
| **Ideal para** | Producción real, sin caducidad |

---

### OPCIÓN D: Fly.io

| Aspecto | Detalle |
|---------|---------|
| **Plan gratuito** | 3 VMs compartidas, 3 GB almacenamiento |
| **Docker** | Soporte nativo completo |
| **Base de datos** | No incluida gratis (usar Neon) |
| **Limitación** | Requiere tarjeta de crédito para registro |

---

### ❌ Por qué NO usar estas opciones para el backend NestJS

| Servicio | Razón |
|----------|-------|
| **Vercel** (solo backend) | Solo funciona con funciones serverless, NestJS no es compatible |
| **Netlify** (solo backend) | Igual que Vercel, serverless únicamente |
| **GitHub Pages** | Solo archivos estáticos, sin servidor |
| **Heroku** | Eliminó el plan gratuito en 2022 |

---

## 🚀 GUÍA DE DESPLIEGUE PASO A PASO

### PASO 1: Configurar la base de datos en Neon

1. Ir a [neon.tech](https://neon.tech) → **Start for free**
2. Crear proyecto: `appmicole`
3. Copiar la `DATABASE_URL` que tiene este formato:
   ```
   postgresql://usuario:contraseña@ep-xxx.us-east-1.aws.neon.tech/appmicole?sslmode=require
   ```
4. Guardarla, se usará en el paso siguiente.

---

### PASO 2: Desplegar el Backend en Render

1. Subir el proyecto a GitHub (si no está):
   ```powershell
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/TU_USUARIO/appmicole-backend.git
   git push -u origin main
   ```

2. Ir a [render.com](https://render.com) → **New** → **Web Service**

3. Conectar el repositorio de GitHub

4. Configurar:
   ```
   Name:        appmicole-backend
   Environment: Docker
   Branch:      main
   Dockerfile:  ./backend/Dockerfile
   ```

5. Agregar variables de entorno:
   ```
   DATABASE_URL    = postgresql://...@neon.tech/appmicole?sslmode=require
   JWT_SECRET      = [una cadena aleatoria larga y segura, ej: 64 caracteres]
   JWT_EXPIRATION  = 7d
   PORT            = 3000
   NODE_ENV        = production
   ```

6. Click en **Create Web Service** → Render build y despliega automáticamente.

7. URL del backend será algo como:
   ```
   https://appmicole-backend.onrender.com
   ```

---

### PASO 3: Ejecutar migraciones en producción

Una vez desplegado el backend, conectarse a la consola de Render:
```bash
# En el Shell de Render o como comando de inicio
npx prisma migrate deploy
npx prisma db seed
```

O configurar en Render como "Pre-deploy command":
```
npx prisma migrate deploy
```

---

### PASO 4: Configurar el Frontend para producción

Editar el archivo de configuración de la API en el frontend para apuntar al backend desplegado:

```javascript
// Frontend/src/js/services/api.config.js (o donde esté la URL base)
const API_URL = 'https://appmicole-backend.onrender.com/api/v1';
```

---

### PASO 5: Desplegar el Frontend en Vercel

1. Ir a [vercel.com](https://vercel.com) → **New Project**

2. Importar el repositorio de GitHub (misma cuenta)

3. Configurar:
   ```
   Root Directory:    Frontend/
   Build Command:     npm run build
   Output Directory:  dist
   ```

4. Click en **Deploy**

5. URL del frontend será:
   ```
   https://appmicole.vercel.app
   ```

---

## ⚙️ CONFIGURACIÓN EXTRA RECOMENDADA

### Variables de entorno para producción (`backend/.env.production`)

```env
# Base de datos (Neon)
DATABASE_URL="postgresql://usuario:pass@host.neon.tech/appmicole?sslmode=require"

# JWT - CAMBIAR en producción
JWT_SECRET="cambiar_por_una_clave_de_al_menos_64_caracteres_aleatoria_y_segura"
JWT_EXPIRATION="7d"

# App
PORT=3000
NODE_ENV=production
```

> ⚠️ **SEGURIDAD**: Nunca subir el `.env` a Git. Usar `.gitignore`.

### `.gitignore` mínimo necesario

```
# En backend/
.env
.env.production
dist/
node_modules/
coverage/

# En Frontend/
dist/
node_modules/
```

---

## 📈 TABLA COMPARATIVA FINAL

| Criterio | Render+Neon+Vercel | Railway+Vercel | Oracle Free |
|----------|--------------------|----------------|-------------|
| **Costo** | $0 | $0-$5/mes | $0 |
| **Facilidad de setup** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| **Velocidad (cold start)** | ⚠️ 30s si inactivo | ✅ Sin cold start | ✅ Sin cold start |
| **Docker support** | ✅ | ✅ | ✅ |
| **PostgreSQL** | ✅ (Neon) | ✅ (integrado) | ✅ (20 GB) |
| **Dominio personalizado** | ✅ | ✅ | ✅ |
| **CI/CD automático** | ✅ (GitHub) | ✅ (GitHub) | ❌ manual |
| **Ideal para** | Demo/académico | Demo/académico | Producción real |

---

## 🛡️ CONSIDERACIONES DE SEGURIDAD PARA PRODUCCIÓN

1. **JWT_SECRET**: Debe ser una cadena aleatoria de ≥ 64 caracteres. Usar:
   ```powershell
   # En PowerShell, generar una clave segura:
   [System.Web.Security.Membership]::GeneratePassword(64, 10)
   # O:
   -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 64 | ForEach-Object {[char]$_})
   ```

2. **CORS**: Configurar en NestJS para permitir solo el dominio de Vercel:
   ```typescript
   // main.ts
   app.enableCors({
     origin: ['https://appmicole.vercel.app'],
     methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
   });
   ```

3. **HTTPS**: Render y Vercel incluyen certificado SSL automáticamente ✅

4. **Base de datos**: Neon usa SSL por defecto (`?sslmode=require`) ✅
