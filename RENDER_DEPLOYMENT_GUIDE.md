# 🚀 Guía de Despliegue en Render

## Ventajas de Render vs Railway

```
✅ Completamente GRATUITO (sin límite de tiempo)
✅ PostgreSQL incluida y gratuita
✅ Dockerfiles soportados
✅ Auto-deploy desde GitHub
✅ Nivel gratuito permanente

⚠️ Limitaciones:
   • Auto-sleep después de 15 min de inactividad
   • Cold start: 30-50 seg en primera solicitud
   • 0.5 vCPU, 512 MB RAM
   • Pero IDEAL para MVPs y prototipos
```

---

## Paso 1: Crear Cuenta en Render

1. Ve a https://render.com
2. Click en **"Sign Up"**
3. Conecta con GitHub (recomendado)
4. Autoriza acceso a tus repositorios

---

## Paso 2: Crear Base de Datos PostgreSQL

1. En dashboard de Render, click **"+ New +"**
2. Selecciona **"PostgreSQL"**
3. Completa:
   ```
   Name: inapp-db
   Database: inapp_db
   User: inapp_user
   Region: Ohio (o más cercano a ti)
   ```
4. Click **"Create Database"**
5. Espera 2-3 minutos

**Render te proporcionará:**
- Internal Database URL (usa esta)
- External Database URL
- Host, User, Password, Port

---

## Paso 3: Crear Web Service (Backend)

### Opción A: Deploy automático desde GitHub (Recomendado)

1. Click **"+ New +"** → **"Web Service"**
2. Selecciona **"Connect a repository"**
3. Autoriza GitHub si es necesario
4. Busca: `analisis_datos_appmicole`
5. Selecciona el repositorio

6. Configura el servicio:
   ```
   Name: inapp-backend
   Environment: Docker
   Root Directory: backend
   Build Command: (déjalo vacío, usa Dockerfile)
   Start Command: npm run start:prod
   Region: Ohio (o cercano)
   Branch: main
   ```

7. Click **"Advanced"** y agrega variables:
   ```
   NODE_ENV=production
   JWT_SECRET=GENERAR_NUEVA_CLAVE
   DATABASE_URL=[COPIA LA URL INTERNA DE POSTGRESQL]
   PORT=3000
   ```

8. Click **"Create Web Service"**
9. Espera el build (5-10 minutos)

### Opción B: Deploy manual con CLI

```bash
npm install -g @render/cli
render login
cd tu-proyecto
render deploy
```

---

## Paso 4: Generar JWT_SECRET Seguro

**En PowerShell:**
```powershell
[Convert]::ToBase64String([System.Random]::new().GetBytes(32))
```

**En Node.js/Windows:**
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copiar resultado y pegarlo en la variable `JWT_SECRET` de Render.

---

## Paso 5: Ejecutar Migraciones de Prisma

Una vez que el backend esté deployado:

### Opción A: Acceder por Shell en Render

1. Backend Service → Shell
2. Ejecuta:
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```

### Opción B: Ejecutar antes del primer deploy

Agregar a `package.json` en backend:
```json
"scripts": {
  "start:prod": "npx prisma migrate deploy && node dist/main.js"
}
```

Así Render ejecuta migraciones automáticamente.

---

## Paso 6: Configurar DATABASE_URL Correctamente

**En Render Dashboard:**

1. Ve a tu servicio PostgreSQL
2. Copia **"Internal Database URL"**
3. Pégalo en el Backend Service → Environment → DATABASE_URL

```
Ejemplo:
postgresql://inapp_user:xxxxx@dpg-xxxxx.oregon-postgres.render.com/inapp_db?schema=public
```

---

## Paso 7: Crear Static Site (Frontend)

### Opción A: Frontend en Render

1. Click **"+ New +"** → **"Static Site"**
2. Conecta repositorio
3. Configura:
   ```
   Name: inapp-frontend
   Environment: Node
   Root Directory: Frontend
   Build Command: npm run build
   Publish Directory: dist
   Branch: main
   ```
4. Agrega variable:
   ```
   VITE_API_URL=https://inapp-backend-xxxxx.render.com/api/v1
   ```
5. Click **"Create Static Site"**

### Opción B: Frontend en Vercel (Mejor para React)

1. Ve a https://vercel.com
2. **"Add New"** → **"Project"**
3. Importa repositorio
4. Root Directory: `Frontend`
5. Framework: **Vite**
6. Agrega env:
   ```
   VITE_API_URL=https://inapp-backend-xxxxx.render.com/api/v1
   ```
7. Deploy

**Vercel es más rápido para frontends estáticos.**

---

## Paso 8: Actualizar Frontend para Usar API

En `Frontend/src/js/` edita archivos que hagan fetch:

```javascript
// Antes:
const API_URL = 'http://localhost:3000/api/v1';

// Después:
const API_URL = process.env.VITE_API_URL || 'http://localhost:3000/api/v1';
```

---

## URLs Finales

```
Backend: https://inapp-backend-xxxxx.render.com
Frontend: https://inapp-frontend-xxxxx.render.com
Base de datos: Managed by Render (no acceso público)
```

---

## Monitorear Logs

1. Backend Service → Logs
2. Ver salida de console.log en tiempo real
3. Buscar errores de conexión a BD

---

## Solución de Problemas en Render

### ❌ "Build failed"
- Verifica que Dockerfile está bien
- Chequea logs: Backend → Logs
- Asegúrate node_modules está en .gitignore

### ❌ "Cannot connect to database"
- Copia la URL INTERNA (no externa)
- Verifica DATABASE_URL está seteada
- Espera a que PostgreSQL esté lista (3 min)

### ❌ "Prisma client missing"
- Agrega a build: `npx prisma generate`
- O está en Dockerfile (ya lo hace)

### ❌ "CORS error en frontend"
- Backend debe tener CORS habilitado
- main.ts ya está configurado

### ❌ "Cold start lento"
- Es normal en plan gratuito (30-50 seg primer request)
- Después es rápido
- Upgrade a pago elimina esto ($7/mes)

### ❌ "App se duerme después de 15 min"
- Render desactiva apps inactivas (plan gratuito)
- Primer request después de inactividad: cold start
- Para producción real: Upgrade a $7/mes

---

## Costos en Render

```
Plan Gratuito (PERMANENTE):
├─ Backend: $0/mes
├─ PostgreSQL: $0/mes
└─ Frontend: $0/mes
TOTAL: $0

Plan Starter (si quieres evitar cold start):
├─ Backend ($7/mes)
├─ PostgreSQL ($15/mes)
└─ Frontend ($0 en Vercel)
TOTAL: ~$22/mes
```

---

## Checklist Final

- [ ] Cuenta creada en Render
- [ ] PostgreSQL creada
- [ ] Backend deployado
- [ ] Frontend deployado
- [ ] Migraciones ejecutadas
- [ ] Variables de entorno configuradas
- [ ] CORS funcionando
- [ ] Frontend conecta al backend

---

## Próximos Pasos Después del Deploy

1. Prueba login en la app
2. Revisa logs para errores
3. Configura dominio personalizado (opcional)
4. Agrega monitoreo
5. Configura alertas

---

## Comandos Útiles

```bash
# Ver estado del deploy
curl https://inapp-backend-xxxxx.render.com/api/v1/health

# Conectar a BD desde terminal (después de deploy)
psql -h <host> -U <user> -d inapp_db

# Ver logs en tiempo real (Render Dashboard)
Backend → Logs → Auto-refresh
```

---

## Support & Documentación

- Docs: https://render.com/docs
- Status: https://status.render.com
- Email: support@render.com

¿Necesitas ayuda en algún paso específico?
